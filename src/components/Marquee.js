import React from 'react';
import { portfolioData } from '../data/portfolioData';

// Slow-scrolling strip of every technology from the resume.
const Marquee = () => {
  const names = [...new Set(portfolioData.skills.filter((g) => g.category !== 'Concepts').flatMap((g) => g.items))];
  const row = [...names, ...names];
  return (
    <div
      aria-hidden="true"
      className="relative mt-10 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <ul className="flex w-max items-center motion-safe:animate-marquee">
        {row.map((name, i) => (
          <li key={`${name}-${i}`} className="flex items-center font-mono text-sm text-muted">
            <span className="px-7">{name}</span>
            <span className="text-accent">•</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Marquee;
