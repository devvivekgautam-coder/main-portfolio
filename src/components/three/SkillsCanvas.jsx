import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Edges,
  Environment,
  Html,
  Lightformer,
  RoundedBox,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_BRAND_COLORS, getSkillIconSvgUrl } from '../../utils/skillIcons';

const DESKTOP_SLOTS = [
  { id: 'html5', pos: [-3.9, 1.85, 0] },
  { id: 'css3', pos: [-1.95, 1.85, 0] },
  { id: 'javascript', pos: [0, 1.85, 0] },
  { id: 'tailwind', pos: [1.95, 1.85, 0] },
  { id: 'bootstrap', pos: [3.9, 1.85, 0] },
  { id: 'nodejs', pos: [-4.05, 0.04, 0] },
  { id: 'express', pos: [-2.12, 0.04, 0] },
  { id: 'react', pos: [0, 0.1, 0.42] },
  { id: 'mysql', pos: [2.12, 0.04, 0] },
  { id: 'mongodb', pos: [4.05, 0.04, 0] },
  { id: 'php', pos: [-3.9, -1.82, 0] },
  { id: 'git', pos: [-1.95, -1.82, 0] },
  { id: 'github', pos: [0, -1.82, 0] },
  { id: 'vscode', pos: [1.95, -1.82, 0] },
  { id: 'vite', pos: [3.9, -1.82, 0] },
];

const TABLET_SLOTS = [
  { id: 'html5', pos: [-2.85, 2.35, 0] },
  { id: 'css3', pos: [-0.95, 2.35, 0] },
  { id: 'javascript', pos: [0.95, 2.35, 0] },
  { id: 'tailwind', pos: [2.85, 2.35, 0] },
  { id: 'bootstrap', pos: [-2.25, 0.78, 0] },
  { id: 'react', pos: [0, 0.85, 0.36] },
  { id: 'nodejs', pos: [2.25, 0.78, 0] },
  { id: 'express', pos: [-2.85, -0.78, 0] },
  { id: 'php', pos: [-0.95, -0.78, 0] },
  { id: 'mysql', pos: [0.95, -0.78, 0] },
  { id: 'mongodb', pos: [2.85, -0.78, 0] },
  { id: 'git', pos: [-2.85, -2.35, 0] },
  { id: 'github', pos: [-0.95, -2.35, 0] },
  { id: 'vscode', pos: [0.95, -2.35, 0] },
  { id: 'vite', pos: [2.85, -2.35, 0] },
];

const MOBILE_SLOTS = [
  { id: 'html5', pos: [-1.62, 2.65, 0] },
  { id: 'react', pos: [0, 2.7, 0.3] },
  { id: 'javascript', pos: [1.62, 2.65, 0] },
  { id: 'css3', pos: [-1.62, 1.32, 0] },
  { id: 'tailwind', pos: [0, 1.32, 0] },
  { id: 'bootstrap', pos: [1.62, 1.32, 0] },
  { id: 'nodejs', pos: [-1.62, 0.0, 0] },
  { id: 'express', pos: [0, 0.0, 0] },
  { id: 'php', pos: [1.62, 0.0, 0] },
  { id: 'mysql', pos: [-1.62, -1.32, 0] },
  { id: 'mongodb', pos: [0, -1.32, 0] },
  { id: 'git', pos: [1.62, -1.32, 0] },
  { id: 'github', pos: [-1.62, -2.65, 0] },
  { id: 'vscode', pos: [0, -2.65, 0] },
  { id: 'vite', pos: [1.62, -2.65, 0] },
];

function usePureLogoTexture(skillId, isFeatured) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let created = null;
    const brandColor = SKILL_BRAND_COLORS[skillId] || '#38bdf8';
    const svgUrl = getSkillIconSvgUrl(skillId, brandColor);

    const buildTexture = (iconImg) => {
      if (cancelled) return;
      const size = 192;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, size, size);

      if (iconImg) {
        const iconDim = isFeatured ? 142 : 128;
        const offset = (size - iconDim) / 2;
        ctx.drawImage(iconImg, offset, offset, iconDim, iconDim);
      }

      created = new THREE.CanvasTexture(canvas);
      created.colorSpace = THREE.SRGBColorSpace;
      created.anisotropy = 2;
      created.needsUpdate = true;
      setTexture(created);
    };

    if (!svgUrl) {
      buildTexture(null);
    } else {
      const img = new Image();
      img.onload = () => buildTexture(img);
      img.onerror = () => buildTexture(null);
      img.src = svgUrl;
    }

    return () => {
      cancelled = true;
      if (created) created.dispose();
    };
  }, [skillId, isFeatured]);

  return texture;
}

function GlassExhibitBox({
  skill,
  basePos,
  isSelected,
  isDimmed,
  onSelect,
  reducedMotion,
  isMobile,
  isTablet,
}) {
  const boxGroupRef = useRef(null);
  const logoRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const isFeatured = Boolean(skill.featured);
  const boxSize = isFeatured
    ? isMobile
      ? 1.12
      : isTablet
        ? 1.36
        : 1.54
    : isMobile
      ? 0.92
      : isTablet
        ? 1.08
        : 1.22;

  const accentColor = isFeatured ? '#22d3ee' : skill.lightColor || '#38bdf8';
  const logoTexture = usePureLogoTexture(skill.id, isFeatured);

  useEffect(() => {
    if (isMobile) return undefined;
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, isMobile]);

  useFrame((state, delta) => {
    if (!boxGroupRef.current) return;
    const t = state.clock.elapsedTime;
    const active = hovered || isSelected;

    const floatY = isFeatured && !reducedMotion ? Math.sin(t * 1.8) * 0.06 : 0;
    const targetZ = basePos[2] + (active ? 0.38 : 0);
    const targetScale = active ? 1.1 : isDimmed ? 0.94 : 1;

    boxGroupRef.current.position.z = THREE.MathUtils.lerp(
      boxGroupRef.current.position.z,
      targetZ,
      delta * 7
    );
    boxGroupRef.current.position.y = THREE.MathUtils.lerp(
      boxGroupRef.current.position.y,
      basePos[1] + floatY,
      delta * 5
    );
    boxGroupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(boxGroupRef.current.scale.x, targetScale, delta * 7)
    );

    if (!reducedMotion) {
      const targetRotY = active
        ? Math.sin(t * 2.2) * 0.15
        : isFeatured
          ? Math.sin(t * 0.9) * 0.08
          : 0;
      const targetRotX = active ? -0.07 : 0;
      boxGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        boxGroupRef.current.rotation.y,
        targetRotY,
        delta * 6
      );
      boxGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        boxGroupRef.current.rotation.x,
        targetRotX,
        delta * 6
      );
    }

    if (logoRef.current && !reducedMotion) {
      const logoRotY = active
        ? Math.sin(t * 2.4) * 0.18
        : Math.sin(t * 1.1 + basePos[0]) * 0.09;
      logoRef.current.rotation.y = THREE.MathUtils.lerp(
        logoRef.current.rotation.y,
        logoRotY,
        delta * 5
      );
    }
  });

  const active = hovered || isSelected;
  const edgeOpacity = isDimmed ? 0.2 : active ? 0.98 : isFeatured ? 0.9 : 0.54;
  const glassOpacity = isDimmed ? 0.04 : active ? 0.13 : isFeatured ? 0.11 : 0.08;

  return (
    <group
      ref={boxGroupRef}
      position={basePos}
      onPointerOver={(e) => {
        if (isMobile) return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => {
        if (isMobile) return;
        setHovered(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(skill.id);
      }}
    >
      {/* Thin Neon Rim Ring inside bottom of glass cube */}
      <mesh
        position={[0, -boxSize * 0.44, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={1}
      >
        <ringGeometry args={[boxSize * 0.28, boxSize * 0.34, 28]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={isDimmed ? 0.16 : active ? 0.95 : isFeatured ? 0.85 : 0.45}
        />
      </mesh>

      {/* Crisp Authentic Technology Logo */}
      {logoTexture && (
        <mesh ref={logoRef} position={[0, 0.02, 0]} renderOrder={1}>
          <planeGeometry args={[boxSize * 0.64, boxSize * 0.64]} />
          <meshBasicMaterial
            map={logoTexture}
            transparent
            alphaTest={0.05}
            opacity={isDimmed ? 0.35 : 1}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Featured Centerpiece Inner Cyan-Blue Aura */}
      {isFeatured && (
        <pointLight
          position={[0, 0.08, 0.35]}
          intensity={active ? 6 : 3.8}
          distance={3.5}
          color="#22d3ee"
        />
      )}

      {/* Crystal-Clear Transparent Rounded Glass Display Cube (smoothness=2 cuts vertices ~70%) */}
      <RoundedBox
        args={[boxSize, boxSize, boxSize]}
        radius={0.1}
        smoothness={2}
        renderOrder={2}
      >
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={glassOpacity}
          roughness={0.03}
          metalness={0}
          ior={1.52}
          reflectivity={1.0}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
          envMapIntensity={active ? 3.2 : 2.2}
          depthWrite={false}
        />
        <Edges
          threshold={15}
          lineWidth={active || isFeatured ? 2.1 : 1.2}
          color={accentColor}
          transparent
          opacity={edgeOpacity}
        />
      </RoundedBox>

      {/* Hover Tooltip on Desktop/Tablet */}
      {hovered && !isMobile && (
        <Html
          position={[0, boxSize * 0.72, 0.2]}
          center
          style={{ pointerEvents: 'none' }}
        >
          <div className="whitespace-nowrap rounded-full border border-cyan-400/50 bg-[#050814]/95 px-3 py-1 font-mono-code text-[11px] font-semibold tracking-wide text-white shadow-[0_0_16px_rgba(56,189,248,0.3)]">
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

function IlluminatedShelf({ y, width, accentColor = '#38bdf8' }) {
  return (
    <group position={[0, y, -0.06]}>
      <RoundedBox args={[width, 0.1, 1.45]} radius={0.03} smoothness={2}>
        <meshStandardMaterial
          color="#0a0e18"
          metalness={0.82}
          roughness={0.28}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.735]}>
        <boxGeometry args={[width - 0.12, 0.024, 0.02]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>
    </group>
  );
}

function MuseumSceneContent({
  skillsById,
  selectedSkillId,
  highlightedIds,
  onSelectSkill,
  isMobile,
  isTablet,
  reducedMotion,
  pointerRef,
}) {
  const { camera, viewport } = useThree();
  const rootRef = useRef(null);
  const dynamicLightRef = useRef(null);
  const vec = useMemo(() => new THREE.Vector3(), []);

  const slots = isMobile
    ? MOBILE_SLOTS
    : isTablet
      ? TABLET_SLOTS
      : DESKTOP_SLOTS;

  const targetSceneWidth = isMobile ? 4.65 : isTablet ? 7.5 : 10.4;
  const targetSceneHeight = isMobile ? 6.85 : isTablet ? 6.4 : 5.4;

  // Guarantees zero horizontal or vertical clipping across 320px -> 2560px viewports
  const fitScale = Math.min(
    1,
    (viewport.width * 0.92) / targetSceneWidth,
    (viewport.height * 0.9) / targetSceneHeight
  );

  const shelves = isMobile
    ? [
        { y: 2.04, width: 4.5, color: '#22d3ee' },
        { y: 0.74, width: 4.5, color: '#38bdf8' },
        { y: -0.58, width: 4.5, color: '#fb923c' },
        { y: -1.9, width: 4.5, color: '#a855f7' },
        { y: -3.22, width: 4.5, color: '#38bdf8' },
      ]
    : isTablet
      ? [
          { y: 1.68, width: 7.2, color: '#38bdf8' },
          { y: 0.04, width: 7.0, color: '#22d3ee' },
          { y: -1.44, width: 7.2, color: '#fb923c' },
          { y: -3.02, width: 7.2, color: '#a855f7' },
        ]
      : [
          { y: 1.15, width: 9.6, color: '#38bdf8' },
          { y: -0.78, width: 10.0, color: '#22d3ee' },
          { y: -2.52, width: 9.6, color: '#fb923c' },
        ];

  useFrame((_, delta) => {
    if (reducedMotion || isMobile) return;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    vec.set(px * 0.55, py * 0.3, 8.8);
    camera.position.lerp(vec, delta * 2.5);
    camera.lookAt(0, -0.05, 0);

    if (dynamicLightRef.current) {
      dynamicLightRef.current.position.x = THREE.MathUtils.lerp(
        dynamicLightRef.current.position.x,
        px * 4.2,
        delta * 4
      );
      dynamicLightRef.current.position.y = THREE.MathUtils.lerp(
        dynamicLightRef.current.position.y,
        py * 2.4,
        delta * 4
      );
    }
  });

  return (
    <>
      <fog attach="fog" args={['#05060b', 10, 26]} />
      <ambientLight intensity={0.58} color="#dbeafe" />
      <directionalLight position={[-6, 6, 6]} intensity={2.0} color="#38bdf8" />
      <directionalLight position={[6, 4, 5]} intensity={1.6} color="#fb923c" />
      <pointLight position={[0, 3.8, 3.6]} intensity={12} color="#8b5cf6" />
      {!isMobile && (
        <pointLight
          ref={dynamicLightRef}
          position={[0, 0, 4.4]}
          intensity={9}
          distance={10}
          color="#38bdf8"
        />
      )}

      {/* Baked once (frames={1}) so cubemap does not re-render every frame */}
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#38bdf8"
          scale={[10, 1.8, 1]}
          position={[-5, 3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fb923c"
          scale={[10, 1.8, 1]}
          position={[5, 2, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#a855f7"
          scale={[8, 1.4, 1]}
          position={[0, 5, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#ffffff"
          scale={[6, 6, 1]}
          position={[0, 1, 6]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={rootRef} scale={fitScale}>
        {shelves.map((shelf, idx) => (
          <IlluminatedShelf
            key={idx}
            y={shelf.y}
            width={shelf.width}
            accentColor={shelf.color}
          />
        ))}

        {slots.map((slot) => {
          const skill = skillsById[slot.id];
          if (!skill) return null;
          const isDimmed =
            highlightedIds !== null && !highlightedIds.has(skill.id);

          return (
            <GlassExhibitBox
              key={skill.id}
              skill={skill}
              basePos={slot.pos}
              isSelected={selectedSkillId === skill.id}
              isDimmed={isDimmed}
              onSelect={onSelectSkill}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              isTablet={isTablet}
            />
          );
        })}

        {/* Glossy Reflective Exhibition Floor (high-FPS, zero dual-pass FBO lag) */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, isMobile ? -3.45 : isTablet ? -3.2 : -2.75, 0]}
        >
          <planeGeometry args={[24, 16]} />
          <meshStandardMaterial
            color="#070a12"
            metalness={0.86}
            roughness={0.22}
            envMapIntensity={1.55}
          />
        </mesh>
      </group>

      {!reducedMotion && !isMobile && (
        <Sparkles
          count={28}
          scale={[10, 6.5, 4]}
          size={1.4}
          speed={0.22}
          opacity={0.28}
          color="#7dd3fc"
        />
      )}
    </>
  );
}

export default function SkillsCanvas({
  skillsById,
  selectedSkillId,
  highlightedIds,
  onSelectSkill,
  isMobile,
  isTablet,
  reducedMotion,
  inView = true,
}) {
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
      camera={{ position: [0, 0, isMobile ? 9.6 : 8.8], fov: isMobile ? 48 : 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <MuseumSceneContent
        skillsById={skillsById}
        selectedSkillId={selectedSkillId}
        highlightedIds={highlightedIds}
        onSelectSkill={onSelectSkill}
        isMobile={isMobile}
        isTablet={isTablet}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
