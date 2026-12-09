import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Footer = () => (
  <footer className="border-t border-line">
    <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
      <p>
        © {new Date().getFullYear()} {portfolioData.name} · {portfolioData.location}
      </p>
      <a href="#home" className="group inline-flex items-center gap-1.5 font-medium transition hover:text-fg">
        Back to top
        <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" />
      </a>
    </div>
  </footer>
);

export default Footer;
