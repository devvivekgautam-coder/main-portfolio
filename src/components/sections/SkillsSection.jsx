import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiChevronLeft, FiChevronRight, FiLayers, FiX } from 'react-icons/fi';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SKILL_BRAND_COLORS, SKILL_ICON_MAP } from '../../utils/skillIcons';
import { useInView } from '../../hooks/useInView';
import { CanvasErrorBoundary } from '../ui/CanvasErrorBoundary';

const SkillsCanvas = lazy(() => import('../three/SkillsCanvas'));

gsap.registerPlugin(ScrollTrigger);

function MuseumFallbackGrid({
  categories,
  selectedSkillId,
  onSelectSkill,
}) {
  return (
    <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-2">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="rounded-2xl border border-slate-800/80 bg-[#070a14]/75 p-5"
        >
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              {cat.label}
            </h3>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: cat.accent }}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {cat.items.map((skill) => {
              const Icon = SKILL_ICON_MAP[skill.id];
              const brandColor = SKILL_BRAND_COLORS[skill.id] || '#38bdf8';
              const isFeatured = Boolean(skill.featured);
              const isSelected = selectedSkillId === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => onSelectSkill(skill.id)}
                  className={`group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl border p-4 text-center backdrop-blur-md transition-all duration-300 ${
                    isSelected || isFeatured
                      ? 'border-cyan-400/60 bg-cyan-500/10 shadow-[0_0_24px_rgba(34,211,238,0.2)]'
                      : 'border-white/15 bg-white/[0.03] hover:-translate-y-1 hover:border-sky-400/50'
                  }`}
                >
                  <span style={{ color: brandColor }}>
                    {Icon && <Icon className="h-8 w-8" />}
                  </span>
                  <span className="font-display text-xs font-semibold text-white">
                    {skill.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SkillsSection({ mediaPrefs }) {
  const { isMobile, isTablet, reducedMotion, webglSupported } = mediaPrefs;
  const sectionRef = useRef(null);
  const [museumStageRef, stageInView] = useInView('260px 0px');

  const [activeWing, setActiveWing] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState('react');
  const [plaqueOpen, setPlaqueOpen] = useState(true);

  const allSkillsFlat = useMemo(
    () =>
      SKILL_CATEGORIES.flatMap((cat) =>
        cat.items.map((item) => ({
          ...item,
          categoryId: cat.id,
          categoryLabel: cat.label,
        }))
      ),
    []
  );

  const skillsById = useMemo(() => {
    const map = {};
    for (const s of allSkillsFlat) {
      map[s.id] = s;
    }
    return map;
  }, [allSkillsFlat]);

  const highlightedIds = useMemo(() => {
    if (activeWing === 'all') return null;
    const cat = SKILL_CATEGORIES.find((c) => c.id === activeWing);
    if (!cat) return null;
    return new Set(cat.items.map((i) => i.id));
  }, [activeWing]);

  const selectedSkill = skillsById[selectedSkillId] || skillsById.react;

  // GSAP ScrollTrigger staggered entrance & depth reveal
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.museum-stagger',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      if (museumStageRef.current) {
        gsap.fromTo(
          museumStageRef.current,
          { scale: 0.96, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: museumStageRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectExhibit = (skillId) => {
    setSelectedSkillId(skillId);
    setPlaqueOpen(true);
  };

  const handleStepExhibit = (delta) => {
    const idx = allSkillsFlat.findIndex((s) => s.id === selectedSkillId);
    const nextIdx = (idx + delta + allSkillsFlat.length) % allSkillsFlat.length;
    setSelectedSkillId(allSkillsFlat[nextIdx].id);
    setPlaqueOpen(true);
  };

  const SelectedIcon = selectedSkill ? SKILL_ICON_MAP[selectedSkill.id] : null;
  const selectedBrandColor = selectedSkill
    ? SKILL_BRAND_COLORS[selectedSkill.id] || '#38bdf8'
    : '#38bdf8';

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Exhibition Ambient Room Glows (Blue & Warm Orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-orange-500/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Museum Header */}
        <div className="museum-stagger mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-mono-code text-xs font-medium tracking-widest text-cyan-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            3D Technology Exhibition
          </span>
          <h2 className="heading-3d-depth mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-sky-100 via-cyan-300 to-orange-300 bg-clip-text text-transparent">
              Glass Technology Museum
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
            Every technology in my stack housed inside crystal-clear 3D glass
            display cubes—centered around React.js. Hover for names or click any
            glass cube to inspect.
          </p>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-sky-400 via-violet-400 to-orange-400" />
        </div>

        {/* Exhibition Wing Filter Controls */}
        <div className="museum-stagger mb-6 flex flex-wrap items-center justify-center gap-2 sm:mb-7 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setActiveWing('all')}
            className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold tracking-wider uppercase transition-all sm:text-xs ${
              activeWing === 'all'
                ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.22)]'
                : 'border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
            }`}
          >
            All Exhibits
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeWing === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveWing(cat.id);
                  if (cat.items.length) {
                    setSelectedSkillId(cat.items[0].id);
                    setPlaqueOpen(true);
                  }
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-[11px] font-semibold tracking-wider uppercase transition-all sm:text-xs ${
                  active
                    ? 'border border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.22)]'
                    : 'border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Single Futuristic 3D Exhibition Room Stage (No duplicate grid below) */}
        <div
          ref={museumStageRef}
          className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-[#05070e] shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          {/* Top Subtle Room Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/75 bg-[#060912]/90 px-4 py-3 text-[11px] backdrop-blur-md sm:px-5 sm:text-xs">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              <span className="font-mono-code tracking-wider text-slate-300 uppercase">
                Exhibition Hall · 15 Transparent Glass Cases
              </span>
            </div>
            <span className="font-mono-code text-[11px] text-slate-400">
              Centerpiece: React.js · Click any glass cube to inspect
            </span>
          </div>

          {/* 3D Canvas Viewport */}
          <div className="relative h-[470px] w-full xs:h-[510px] sm:h-[580px] lg:h-[640px]">
            {webglSupported ? (
              <CanvasErrorBoundary
                fallback={
                  <MuseumFallbackGrid
                    categories={SKILL_CATEGORIES}
                    selectedSkillId={selectedSkillId}
                    onSelectSkill={handleSelectExhibit}
                  />
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center font-mono-code text-xs tracking-widest text-cyan-300 uppercase">
                      Illuminating 3D Exhibition Hall...
                    </div>
                  }
                >
                  <SkillsCanvas
                    skillsById={skillsById}
                    selectedSkillId={selectedSkillId}
                    highlightedIds={highlightedIds}
                    onSelectSkill={handleSelectExhibit}
                    isMobile={isMobile}
                    isTablet={isTablet}
                    reducedMotion={reducedMotion}
                    inView={stageInView}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <MuseumFallbackGrid
                categories={SKILL_CATEGORIES}
                selectedSkillId={selectedSkillId}
                onSelectSkill={handleSelectExhibit}
              />
            )}

            {/* Minimal Selected Exhibit Plaque (only shown when selected/open) */}
            <AnimatePresence mode="wait">
              {plaqueOpen && selectedSkill && (
                <motion.div
                  key={selectedSkill.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-auto absolute right-2.5 bottom-2.5 left-2.5 z-20 mx-auto max-w-xl rounded-2xl border border-cyan-400/35 bg-[#060913]/92 p-3 shadow-[0_14px_36px_rgba(0,0,0,0.75)] backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4 sm:p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="flex items-start gap-3 sm:gap-3.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 sm:h-12 sm:w-12"
                        style={{
                          color: selectedBrandColor,
                          boxShadow: `0 0 18px ${selectedBrandColor}30`,
                        }}
                      >
                        {SelectedIcon && <SelectedIcon className="h-5 w-5 sm:h-7 sm:w-7" />}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-bold text-white sm:text-lg">
                            {selectedSkill.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono-code text-[10px] tracking-wider text-cyan-300 uppercase">
                            <FiLayers className="h-2.5 w-2.5" />
                            {selectedSkill.categoryLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {selectedSkill.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStepExhibit(-1)}
                        aria-label="Previous exhibit"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-white"
                      >
                        <FiChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepExhibit(1)}
                        aria-label="Next exhibit"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-white"
                      >
                        <FiChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlaqueOpen(false)}
                        aria-label="Close exhibit plaque"
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
                      >
                        <FiX className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
