import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const NAV = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

// Which section is on screen, and whether the page has scrolled.
const useScrollState = () => {
  const [state, setState] = useState({ scrolled: false, active: '' });
  useEffect(() => {
    const update = () => {
      let active = '';
      NAV.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) active = id;
      });
      const scrolled = window.scrollY > 24;
      setState((p) => (p.scrolled === scrolled && p.active === active ? p : { scrolled, active }));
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

const Navbar = ({ theme, onToggleTheme }) => {
  const { scrolled, active } = useScrollState();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const first = portfolioData.name.split(' ')[0];

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2"
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6">
        <div
          className={`mx-auto max-w-5xl rounded-2xl border transition-all duration-300 ${
            scrolled || open
              ? 'border-line bg-surface/80 shadow-2xl shadow-black/20 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <div className="flex h-14 items-center justify-between px-3">
            <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-bold text-[rgb(var(--on-accent))]">
                {portfolioData.name.charAt(0)}
              </span>
              <span className="font-mono text-sm font-semibold">
                {first}
                <span className="text-accent">.java</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={active === id ? 'true' : undefined}
                      className={`relative block px-3 py-2 text-sm font-semibold transition-colors ${
                        active === id ? 'text-accent' : 'text-muted hover:text-fg'
                      }`}
                    >
                      {label}
                      {active === id && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={portfolioData.resumeUrl}
                download={portfolioData.resumeFileName}
                className="hidden h-9 items-center gap-2 rounded-xl border border-line bg-surface/70 px-3.5 text-sm font-semibold transition hover:border-accent/50 sm:flex"
              >
                <FiDownload size={14} className="text-accent" /> Resume
              </a>
              <button
                type="button"
                onClick={onToggleTheme}
                className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface/70 text-muted transition hover:border-accent/50 hover:text-fg"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
              </button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface/70 lg:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                {open ? <FiX size={17} /> : <FiMenu size={17} />}
              </button>
            </div>
          </div>

          {open && (
            <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line p-2 lg:hidden">
              <ul>
                {NAV.map(([id, label], i) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 font-semibold ${
                        active === id ? 'bg-accent/10 text-accent' : 'text-fg/85'
                      }`}
                    >
                      {label}
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
