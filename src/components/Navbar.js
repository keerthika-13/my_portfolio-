import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { EASE } from './ui/Reveal';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// Tracks whether the page has scrolled and which section is currently in view.
const useScrollState = () => {
  const [state, setState] = useState({ scrolled: false, active: '' });

  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.4;
      let active = '';
      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) active = id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0;
      if (atBottom) active = NAV_ITEMS[NAV_ITEMS.length - 1].id;

      const scrolled = window.scrollY > 24;
      setState((prev) => (prev.scrolled === scrolled && prev.active === active ? prev : { scrolled, active }));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return state;
};

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-line bg-surface/70 text-muted transition hover:border-fg/25 hover:text-fg"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          initial={{ y: -14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

const Navbar = () => {
  const { scrolled, active } = useScrollState();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const elevated = scrolled || open;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="container-x pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-full border py-2 pl-2 pr-2 transition-all duration-300 ${
            elevated
              ? 'border-line bg-surface/75 shadow-lg shadow-black/[0.04] backdrop-blur-xl dark:shadow-black/40'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#home" className="group flex items-center gap-2.5 rounded-full pr-2" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-display text-[13px] font-bold tracking-tight text-white shadow-lg shadow-indigo-600/30 transition group-hover:scale-105">
              {portfolioData.initials}
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:inline">{portfolioData.name}</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active === item.id ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-surface-2"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-fg px-4 text-sm font-semibold text-bg transition hover:bg-fg/90 sm:inline-flex"
            >
              Resume <FiArrowUpRight size={15} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface/70 text-fg lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="mt-2 origin-top rounded-3xl border border-line bg-surface/90 p-2 shadow-xl backdrop-blur-xl lg:hidden"
            >
              <ul className="grid gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                        active === item.id ? 'bg-surface-2 text-fg' : 'text-muted hover:bg-surface-2/60 hover:text-fg'
                      }`}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-muted/70">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 w-full sm:hidden"
              >
                View resume <FiArrowUpRight size={15} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
