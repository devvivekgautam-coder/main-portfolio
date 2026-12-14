import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Loads assets/images/icon.png via Vite BASE_URL, auto-crops outer white padding
 * around the circular VG emblem, and returns a transparent circular CanvasTexture.
 */
function useCroppedVGTexture() {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let createdTexture = null;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `${import.meta.env.BASE_URL}assets/images/icon.png`;

    img.onload = () => {
      if (cancelled) return;

      const size = 512;
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = img.width;
      tempCanvas.height = img.height;
      const tCtx = tempCanvas.getContext('2d');
      tCtx.drawImage(img, 0, 0);

      const { data, width, height } = tCtx.getImageData(0, 0, img.width, img.height);
      let minX = width;
      let minY = height;
      let maxX = 0;
      let maxY = 0;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4;
          if (data[i + 3] > 20 && (data[i] < 242 || data[i + 1] < 242 || data[i + 2] < 242)) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const cropW = Math.max(1, maxX - minX);
      const cropH = Math.max(1, maxY - minY);
      const cropSize = Math.max(cropW, cropH);
      const sx = minX + cropW / 2 - cropSize / 2;
      const sy = minY + cropH / 2 - cropSize / 2;

      const outCanvas = document.createElement('canvas');
      outCanvas.width = size;
      outCanvas.height = size;
      const oCtx = outCanvas.getContext('2d');

      oCtx.clearRect(0, 0, size, size);
      oCtx.save();
      oCtx.beginPath();
      oCtx.arc(size / 2, size / 2, size * 0.492, 0, Math.PI * 2);
      oCtx.closePath();
      oCtx.clip();
      oCtx.drawImage(tempCanvas, sx, sy, cropSize, cropSize, 0, 0, size, size);
      oCtx.restore();

      createdTexture = new THREE.CanvasTexture(outCanvas);
      createdTexture.colorSpace = THREE.SRGBColorSpace;
      createdTexture.anisotropy = 4;
      createdTexture.needsUpdate = true;
      setTexture(createdTexture);
    };

    return () => {
      cancelled = true;
      if (createdTexture) createdTexture.dispose();
    };
  }, []);

  return texture;
}

function VGLogoMedallion({ reducedMotion, pointerRef }) {
  const groupRef = useRef(null);
  const spinVelocityRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const logoTexture = useCroppedVGTexture();
  const { viewport } = useThree();

  // Dynamically fit emblem within its responsive container width/height
  const fitScale = Math.min(1.05, Math.min(viewport.width, viewport.height) / 4.2);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    if (spinVelocityRef.current > 0) {
      spinVelocityRef.current = Math.max(0, spinVelocityRef.current - delta * 3.8);
    }

    if (!reducedMotion) {
      const targetRotY = pointerRef.current.x * 0.38 + Math.sin(t * 0.8) * 0.15;
      const targetRotX = -pointerRef.current.y * 0.25 + Math.cos(t * 0.7) * 0.07;

      if (spinVelocityRef.current > 0.01) {
        groupRef.current.rotation.y += delta * (4.5 * spinVelocityRef.current);
      } else {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetRotY,
          delta * 3.5
        );
      }
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 3.5
      );
    }

    const targetScale = fitScale * (hovered ? 1.06 : 1);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 5)
    );
  });

  return (
    <group
      ref={groupRef}
      scale={fitScale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        spinVelocityRef.current = 1.6;
      }}
    >
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.28}
      >
        {/* 3D Metallic Gold Bezel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.56, 1.56, 0.2, 48]} />
          <meshStandardMaterial
            color="#d4a017"
            emissive="#78350f"
            emissiveIntensity={hovered ? 0.65 : 0.25}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Subtle Outer Silver/Gold Rim Ring */}
        <mesh>
          <torusGeometry args={[1.72, 0.018, 12, 64]} />
          <meshStandardMaterial
            color={hovered ? '#FFD700' : '#C0C0C0'}
            emissive={hovered ? '#FFD700' : '#A0A0A0'}
            emissiveIntensity={hovered ? 1.2 : 0.55}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        {/* Front VG Logo Face */}
        {logoTexture && (
          <mesh position={[0, 0, 0.104]}>
            <circleGeometry args={[1.52, 48]} />
            <meshStandardMaterial
              map={logoTexture}
              transparent
              roughness={0.26}
              metalness={0.2}
            />
          </mesh>
        )}

        {/* Back VG Logo Face */}
        {logoTexture && (
          <mesh position={[0, 0, -0.104]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[1.52, 48]} />
            <meshStandardMaterial
              map={logoTexture}
              transparent
              roughness={0.26}
              metalness={0.2}
            />
          </mesh>
        )}
      </Float>
    </group>
  );
}

export default function HeroCanvas({ isMobile, reducedMotion, inView = true }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile || reducedMotion) return undefined;
    const handlePointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, reducedMotion]);

  return (
    <Canvas
      frameloop={inView && !reducedMotion ? 'always' : 'demand'}
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 44, near: 0.1, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.9} color="#f8fafc" />
      <directionalLight position={[4, 5, 6]} intensity={2.1} color="#ffffff" />
      <spotLight
        position={[-5, 4, 5]}
        angle={0.45}
        penumbra={0.8}
        intensity={20}
        color="#FFD700"
      />
      <pointLight position={[3, -2, 3]} intensity={7} color="#E5E7EB" />

      <VGLogoMedallion
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      />

      {/* Baked Contact Shadow (frames=2 avoids per-frame shadow FBO re-rendering) */}
      <ContactShadows
        frames={2}
        position={[0, -1.95, 0]}
        opacity={0.34}
        scale={4.5}
        blur={2.2}
        far={3.5}
        color="#FFD700"
      />
    </Canvas>
  );
}
