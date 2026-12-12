import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiExternalLink, FiEye, FiGithub, FiLayers, FiX } from 'react-icons/fi';
import { PROJECTS } from '../../data/projects';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';

export default function ProjectsSection({ reducedMotion }) {
  const [previewProject, setPreviewProject] = useState(null);
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef, reducedMotion);

  useEffect(() => {
    if (!previewProject) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [previewProject]);

  return (
    <section id="projects" ref={sectionRef} className="relative overflow-x-clip py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected Projects"
          description="Full stack and frontend applications focused on modern architecture, fluid interfaces, and engaging digital experiences."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((project, idx) => {
            const hasExternalDemo = Boolean(project.liveUrl);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={6}
                  className="group glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-3xl"
                >
                  {/* Thumbnail Stage */}
                  <div className="relative overflow-hidden border-b border-zinc-800/80 bg-[#0a0a0a]">
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} preview thumbnail`}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-70" />
                    <span className="absolute top-4 left-4 rounded-full border border-[#FFD700]/35 bg-zinc-950/85 px-3 py-1 font-mono-code text-[11px] tracking-wider text-[#FFED9C] uppercase backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="heading-3d-depth font-display text-2xl font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <span className="text-gradient-silver">{project.title}</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.shortDescription}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono-code text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6 sm:pt-7">
                      {hasExternalDemo ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] min-w-[125px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#B8860B] px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_rgba(255,215,0,0.28)] transition-all hover:shadow-[0_0_28px_rgba(255,215,0,0.45)]"
                        >
                          <FiExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="inline-flex min-h-[44px] min-w-[125px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#B8860B] px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_0_20px_rgba(255,215,0,0.28)] transition-all hover:shadow-[0_0_28px_rgba(255,215,0,0.45)]"
                        >
                          <FiEye className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </button>
                      )}

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] min-w-[125px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#C0C0C0]/35 bg-zinc-900/80 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-all hover:border-[#FFD700]/60 hover:text-[#FFED9C]"
                      >
                        <FiGithub className="h-3.5 w-3.5" />
                        <span>GitHub Repo</span>
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#FFD700]/35 bg-[#0c0c0e]"
            >
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-300 transition-colors hover:border-[#FFD700] hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>

              <div className="border-b border-zinc-800 bg-[#0a0a0a]">
                <img
                  src={previewProject.thumbnail}
                  alt={previewProject.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD700]/35 bg-[#FFD700]/10 px-3 py-1 font-mono-code text-[11px] text-[#FFED9C] uppercase">
                    <FiLayers className="h-3 w-3" />
                    {previewProject.category}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {previewProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {previewProject.shortDescription}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono-code text-xs tracking-wider text-zinc-400 uppercase">
                    Architecture & Highlights
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {previewProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
                  <p className="text-xs text-zinc-400">
                    Configurable live deployment link via{' '}
                    <code className="font-mono-code text-[#FFD700]">src/data/projects.js</code>
                  </p>
                  <a
                    href={previewProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FFD700]/45 bg-[#FFD700]/15 px-4 py-2 text-xs font-semibold text-[#FFED9C] transition-all hover:bg-[#FFD700]/25"
                  >
                    <FiGithub className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
