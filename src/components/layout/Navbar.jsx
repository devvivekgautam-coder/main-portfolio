import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';
import { NAV_LINKS, PROFILE } from '../../data/profile';

export default function Navbar({ activeSection, onNavigate, onMenuToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrolled = window.scrollY > 36;
    setScrolled(lastScrolled);

    const handleScroll = () => {
      const next = window.scrollY > 36;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    onMenuToggle?.(mobileOpen);
    return () => onMenuToggle?.(false);
  }, [mobileOpen, onMenuToggle]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    window.requestAnimationFrame(() => onNavigate(id));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-300 ${
        scrolled
          ? 'border-b border-zinc-800/80 bg-[#0a0a0a]/92 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.55)] backdrop-blur-md'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg text-base font-bold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:gap-3 sm:text-lg"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[#FFD700]/45 bg-zinc-900/90 shadow-[0_0_18px_rgba(255,215,0,0.2)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={PROFILE.favicon}
              alt="VG Logo"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
          </span>
          <span className="font-display text-lg tracking-wide sm:text-xl">
            <span className="text-zinc-200">Port</span>
            <span className="text-gradient-gold">folium</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-zinc-800/90 bg-zinc-950/80 p-1.5 backdrop-blur-md lg:flex xl:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] xl:px-4 ${
                    isActive
                      ? 'text-[#FFED9C]'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#FFD700]/45 bg-gradient-to-r from-[#FFD700]/20 via-[#B8860B]/15 to-[#C0C0C0]/20 shadow-[0_0_16px_rgba(255,215,0,0.2)]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#FFD700]/45 bg-gradient-to-r from-[#FFD700]/15 via-[#B8860B]/15 to-[#C0C0C0]/15 px-4 py-2 text-sm font-semibold text-[#FFED9C] shadow-[0_0_20px_rgba(255,215,0,0.14)] transition-all duration-300 hover:border-[#FFD700]/80 hover:shadow-[0_0_26px_rgba(255,215,0,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] xl:px-5"
          >
            <span>Let&apos;s Connect</span>
            <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile & Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/90 text-zinc-200 transition-colors hover:border-[#FFD700]/50 hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] lg:hidden"
        >
          {mobileOpen ? <HiX className="h-5 w-5" /> : <HiOutlineMenuAlt3 className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[68px] -z-10 bg-black/65 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="mx-4 mt-2.5 max-h-[calc(100dvh-5.25rem)] overflow-y-auto rounded-2xl border border-zinc-800/90 bg-[#0d0d0f]/98 p-4 shadow-2xl backdrop-blur-md lg:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleLinkClick(e, link.id)}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                          isActive
                            ? 'border border-[#FFD700]/35 bg-gradient-to-r from-[#FFD700]/15 to-[#C0C0C0]/10 text-[#FFED9C]'
                            : 'text-zinc-300 hover:bg-zinc-900/70 hover:text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
