import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import { NAV_LINKS } from './data/profile';
import { useMediaPreferences } from './hooks/useMediaPreferences';

const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const SkillsSection = lazy(() => import('./components/sections/SkillsSection'));
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection'));
const JourneySection = lazy(() => import('./components/sections/JourneySection'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function SectionSkeleton({ id }) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="h-56 animate-pulse rounded-3xl border border-zinc-800/70 bg-zinc-900/40" />
    </section>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const lenisRef = useRef(null);
  const mediaPrefs = useMediaPreferences();

  // Initialize Lenis smooth scroll synced cleanly with GSAP ScrollTrigger (single RAF loop)
  useEffect(() => {
    if (mediaPrefs.reducedMotion || mediaPrefs.isMobile) {
      lenisRef.current = null;
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.13,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateRaf);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [mediaPrefs.reducedMotion, mediaPrefs.isMobile]);

  // Zero-reflow IntersectionObserver ScrollSpy (no offsetTop reads on scroll)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const link of NAV_LINKS) {
          const r = ratios.get(link.id) || 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = link.id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -35% 0px',
        threshold: [0.05, 0.2, 0.4, 0.65],
      }
    );

    const observeAll = () => {
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) observer.observe(el);
      }
    };

    observeAll();
    const retryTimer = window.setTimeout(observeAll, 600);

    return () => {
      window.clearTimeout(retryTimer);
      observer.disconnect();
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollLockCleanupRef = useRef(null);

  const handleScrollLock = useCallback((locked) => {
    if (scrollLockCleanupRef.current) {
      scrollLockCleanupRef.current();
      scrollLockCleanupRef.current = null;
    }

    if (lenisRef.current) {
      if (locked) lenisRef.current.stop();
      else lenisRef.current.start();
    }

    const val = locked ? 'hidden' : '';
    document.documentElement.style.overflow = val;
    document.body.style.overflow = val;

    if (locked) {
      const preventScroll = (e) => {
        const drawer = document.getElementById('mobile-nav-drawer');
        if (drawer && drawer.contains(e.target) && drawer.scrollHeight > drawer.clientHeight) {
          return;
        }
        e.preventDefault();
      };
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      scrollLockCleanupRef.current = () => {
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
      };
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-zinc-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onMenuToggle={handleScrollLock}
      />

      <main>
        <HeroSection onNavigate={handleNavigate} mediaPrefs={mediaPrefs} />

        <Suspense fallback={<SectionSkeleton id="about" />}>
          <AboutSection mediaPrefs={mediaPrefs} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton id="skills" />}>
          <SkillsSection mediaPrefs={mediaPrefs} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton id="projects" />}>
          <ProjectsSection reducedMotion={mediaPrefs.reducedMotion} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton id="journey" />}>
          <JourneySection reducedMotion={mediaPrefs.reducedMotion} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton id="contact" />}>
          <ContactSection reducedMotion={mediaPrefs.reducedMotion} />
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
