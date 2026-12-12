import { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FiArrowDown, FiArrowRight, FiMail, FiMousePointer } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { useInView } from '../../hooks/useInView';
import { CanvasErrorBoundary } from '../ui/CanvasErrorBoundary';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

export default function HeroSection({ onNavigate, mediaPrefs }) {
  const sectionRef = useRef(null);
  const titleTiltRef = useRef(null);
  const [canvasWrapRef, canvasInView] = useInView('200px 0px');
  const { isMobile, reducedMotion, webglSupported } = mediaPrefs;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.08,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Direct DOM transform update via RAF (zero React re-renders on pointermove)
  useEffect(() => {
    if (reducedMotion || isMobile) return undefined;

    let rafId = 0;
    let targetRx = 0;
    let targetRy = 0;

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRx = -ny * 4;
      targetRy = nx * 5;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (titleTiltRef.current) {
            titleTiltRef.current.style.transform = `perspective(900px) rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
          }
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isMobile]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0a0a0a] pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:px-8">
        {/* 3D VG Logo Column (Top on Mobile, Right Column on Tablet/Desktop) */}
        <div
          ref={canvasWrapRef}
          className="order-1 h-[200px] w-full min-w-0 overflow-hidden xs:h-[230px] sm:h-[270px] md:order-2 md:col-span-5 md:h-[380px] lg:col-span-5 lg:h-[480px] xl:h-[520px]"
        >
          {webglSupported ? (
            <CanvasErrorBoundary
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <img
                    src={PROFILE.favicon}
                    alt="VG Logo"
                    width={192}
                    height={192}
                    className="h-40 w-40 rounded-full object-contain drop-shadow-[0_0_28px_rgba(255,215,0,0.28)] sm:h-52 sm:w-52"
                  />
                </div>
              }
            >
              <Suspense fallback={null}>
                <HeroCanvas
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                  inView={canvasInView}
                />
              </Suspense>
            </CanvasErrorBoundary>
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <img
                src={PROFILE.favicon}
                alt="VG Logo"
                width={192}
                height={192}
                className="h-40 w-40 rounded-full object-contain drop-shadow-[0_0_28px_rgba(255,215,0,0.28)] sm:h-52 sm:w-52"
              />
            </div>
          )}
        </div>

        {/* Hero Typography & CTAs (Below Logo on Mobile, Left Column on Tablet/Desktop) */}
        <div className="order-2 min-w-0 md:order-1 md:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-zinc-950/90 px-3.5 py-1.5 text-[11px] font-medium tracking-widest text-[#FFED9C] uppercase sm:px-4 sm:py-2 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD700] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD700]" />
            </span>
            <span>Interactive 3D Portfolio</span>
          </div>

          <p className="hero-stagger mt-5 font-mono-code text-xs font-semibold tracking-[0.24em] text-[#FFD700] uppercase sm:mt-6 sm:text-sm">
            HELLO, I&apos;M
          </p>

          {/* Fluid Metallic Chrome 3D Typography */}
          <div
            ref={titleTiltRef}
            className="hero-stagger mt-1.5 transition-transform duration-200 ease-out will-change-transform"
          >
            <h1 className="font-display text-[clamp(2.1rem,6.5vw,4.6rem)] leading-[1.03] font-extrabold tracking-tight">
              <span className="text-chrome-3d block break-words">VIVEK GAUTAM</span>
            </h1>
            <p className="mt-2.5 font-display text-[clamp(1.2rem,2.7vw,2rem)] font-bold tracking-tight text-gradient-gold sm:mt-3">
              {PROFILE.heroRole}
            </p>
          </div>

          <p className="hero-stagger mt-3.5 max-w-lg text-sm leading-relaxed text-[#C0C0C0] sm:mt-5 sm:text-base lg:text-lg">
            {PROFILE.heroTagline}
          </p>

          <div className="hero-stagger mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('projects')}
              className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFD700] via-[#FACC15] to-[#B8860B] px-5 py-3 text-xs font-semibold text-zinc-950 shadow-[0_0_26px_rgba(255,215,0,0.34)] transition-shadow hover:shadow-[0_0_38px_rgba(255,215,0,0.52)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFED9C] sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Explore My Work</span>
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C0C0C0]/40 bg-zinc-950/90 px-5 py-3 text-xs font-semibold text-zinc-100 transition-all hover:border-[#FFD700]/70 hover:text-[#FFED9C] hover:shadow-[0_0_20px_rgba(255,215,0,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <FiMail className="h-4 w-4 text-[#FFD700]" />
              <span>Contact Me</span>
            </motion.button>
          </div>

          <div className="hero-stagger mt-6 flex flex-wrap items-center gap-3 text-[11px] text-zinc-400 sm:mt-8 sm:text-xs">
            <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-950/80 px-3 py-1.5">
              <FiMousePointer className="shrink-0 text-[#FFD700]" />
              <span>Tap or click VG logo to spin in 3D</span>
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue (Hidden on short landscape screens to prevent crowding) */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="mt-6 hidden cursor-pointer flex-col items-center gap-1 self-center text-xs font-mono-code tracking-widest text-zinc-400 uppercase transition-colors hover:text-[#FFD700] sm:flex md:mt-8"
      >
        <span>Scroll</span>
        <FiArrowDown className="h-4 w-4 animate-bounce text-[#FFD700]" />
      </button>
    </section>
  );
}
