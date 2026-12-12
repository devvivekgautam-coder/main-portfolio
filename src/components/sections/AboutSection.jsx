import { useRef } from 'react';
import { FiCode, FiCompass, FiCpu, FiDownload, FiLayers, FiMapPin, FiUser } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';

const PILLAR_ICONS = {
  journey: FiCompass,
  'problem-solving': FiCpu,
  'modern-web': FiCode,
  'creative-ui': FiLayers,
};

export default function AboutSection({ mediaPrefs }) {
  const { reducedMotion } = mediaPrefs;
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef, reducedMotion);

  return (
    <section id="about" ref={sectionRef} className="relative overflow-x-clip py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting Meaningful Digital Experiences"
          description="Turning complex engineering challenges into fluid, modern web applications."
        />

        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Portrait Card (clean without cube behind portrait) */}
          <div className="gsap-reveal lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
              <TiltCard className="glass-panel glass-panel-hover relative z-10 overflow-hidden rounded-3xl p-3.5 sm:p-4">
                <div className="relative overflow-hidden rounded-2xl bg-[#0a0a0a]">
                  <img
                    src={PROFILE.aboutImage}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs font-medium text-[#FFD700]">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C0C0C0]/35 bg-zinc-900/80 px-3 py-1 text-xs text-[#E5E7EB]">
                    <FiMapPin className="h-3.5 w-3.5 text-[#FFD700]" />
                    {PROFILE.location}
                  </span>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* Right Narrative + Pillars */}
          <div className="gsap-reveal lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code text-zinc-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1">
                  <FiUser className="text-[#FFD700]" />
                  Name: {PROFILE.name}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1">
                  <FiCode className="text-[#C0C0C0]" />
                  {PROFILE.role}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1">
                  <FiMapPin className="text-[#FFD700]" />
                  {PROFILE.location}
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-zinc-200 sm:text-lg">
                {PROFILE.aboutIntro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.resumeUrl}
                  download="Vivek_Gautam_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/45 bg-[#FFD700]/10 px-5 py-2.5 text-sm font-semibold text-[#FFED9C] transition-all hover:border-[#FFD700] hover:bg-[#FFD700]/20 hover:shadow-[0_0_24px_rgba(255,215,0,0.25)]"
                >
                  <FiDownload className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PROFILE.pillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || FiCode;
                return (
                  <TiltCard
                    key={pillar.id}
                    maxTilt={5}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFD700]/30 bg-gradient-to-br from-[#FFD700]/15 to-[#C0C0C0]/10 text-[#FFD700]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono-code text-[11px] tracking-wider text-[#C0C0C0] uppercase">
                          {pillar.subtitle}
                        </p>
                        <h3 className="font-display text-base font-bold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
