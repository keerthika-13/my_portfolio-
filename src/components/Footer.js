import React, { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { socials } from './ui/socials';

export const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-xl border border-accent/50 bg-surface/90 text-accent shadow-xl backdrop-blur transition hover:-translate-y-0.5 sm:bottom-8 sm:right-8"
    >
      <FiArrowUp size={18} />
    </a>
  );
};

const Footer = () => (
  <footer className="border-t border-line">
    <div className="wrap flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
      <p className="font-mono text-xs text-muted">
        <span className="text-accent">{'//'}</span> © {new Date().getFullYear()} {portfolioData.name}
      </p>
      <ul className="flex gap-2">
        {socials.map(({ key, label, href, icon: Icon }) => (
          <li key={key}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-accent"
            >
              <Icon size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
