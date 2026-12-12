import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_MILESTONES } from '../../data/journey';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection({ reducedMotion }) {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-timeline',
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray('.journey-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 34, x: index % 2 === 0 ? -24 : 24 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="journey" ref={sectionRef} className="relative overflow-x-clip py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Developer Roadmap"
          title="My Development Journey"
          description="How curiosity turned into structured full stack engineering and creative project builds."
        />

        <div className="journey-timeline relative mt-12">
          {/* Background Spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-0.5 bg-zinc-800/80 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-Animated Gold & Silver Spine */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-0.5 origin-top bg-gradient-to-b from-[#FFD700] via-[#FFED9C] to-[#C0C0C0] shadow-[0_0_16px_rgba(255,215,0,0.55)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Node Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFD700] bg-[#0a0a0a] shadow-[0_0_14px_rgba(255,215,0,0.75)] md:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFED9C]" />
                  </div>

                  <div
                    className={`journey-card ml-9 sm:ml-11 md:ml-0 md:w-[46%] ${
                      isLeft ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <TiltCard
                      maxTilt={5}
                      className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6"
                    >
                      <span className="inline-block rounded-full border border-[#FFD700]/30 bg-[#FFD700]/10 px-3 py-1 font-mono-code text-[11px] tracking-widest text-[#FFED9C] uppercase">
                        {item.phase}
                      </span>

                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#C0C0C0]">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono-code text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
