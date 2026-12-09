import React from 'react';
import Reveal from './Reveal';

// Javadoc-style label ("/** 01 · about */"), then a big heading whose last words are in the accent gradient.
const SectionHeading = ({ index, label, title, accent, description }) => (
  <Reveal className="mb-12 sm:mb-14">
    <p className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs">
      <span className="text-muted">{'/**'}</span>
      <span className="font-semibold text-accent">{index}</span>
      <span className="text-muted">·</span>
      <span className="text-fg/80">{label}</span>
      <span className="text-muted">{'*/'}</span>
    </p>
    <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
      {title} <span className="text-gradient">{accent}</span>
    </h2>
    {description && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{description}</p>}
  </Reveal>
);

export default SectionHeading;
