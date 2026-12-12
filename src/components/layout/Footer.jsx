import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { NAV_LINKS, PROFILE } from '../../data/profile';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-zinc-800/70 bg-[#070708] pt-14 pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-3">
          <div className="min-w-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 text-xl font-bold text-white"
            >
              <img
                src={PROFILE.favicon}
                alt="VG Logo"
                className="h-8 w-8 rounded-lg object-contain"
              />
              <span className="font-display">
                Port<span className="text-gradient-gold">folium</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {PROFILE.heroTagline} Crafted by {PROFILE.name} with React, Three.js,
              GSAP, and Tailwind CSS.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs text-zinc-400">
              <FiMapPin className="text-[#FFD700]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wider text-zinc-200 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-zinc-400 transition-colors hover:text-[#FFD700]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold tracking-wider text-zinc-200 uppercase">
              Connect
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-w-0 items-center gap-2.5 text-zinc-400 transition-colors hover:text-[#FFD700]"
              >
                <FiMail className="shrink-0 text-[#FFD700]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 transition-all hover:border-[#FFD700]/55 hover:text-[#FFD700] hover:shadow-[0_0_18px_rgba(255,215,0,0.22)]"
                >
                  <FiGithub className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 transition-all hover:border-[#C0C0C0]/60 hover:text-white hover:shadow-[0_0_18px_rgba(192,192,192,0.22)]"
                >
                  <FiLinkedin className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  aria-label="Scroll back to top"
                  className="ml-auto inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3.5 text-xs font-medium text-zinc-300 transition-all hover:border-[#FFD700]/55 hover:text-[#FFD700]"
                >
                  <FiArrowUp className="h-3.5 w-3.5" />
                  <span>Top</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {currentYear} {PROFILE.name}. Built with precision and creativity.
          </p>
          <p className="font-mono-code text-[11px] text-zinc-500">
            React · Three.js · GSAP · Lenis · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
