import React from 'react';
import Reveal from './Reveal';

// "01 / about ———" label + bold display heading with a gradient accent word.
export const SectionLabel = ({ index, eyebrow, className = '' }) => (
  <p className={`flex items-center gap-3 font-mono text-xs font-medium lowercase tracking-[0.16em] ${className}`}>
    <span className="text-accent">{index}</span>
    <span className="text-muted/50">/</span>
    <span className="text-muted">{eyebrow}</span>
    <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-accent/60 to-transparent" />
  </p>
);

export const Accent = ({ children }) => (
  <span className="text-gradient">
    {children}
    <span className="text-accent">.</span>
  </span>
);

const SectionHeading = ({ index, eyebrow, title, accent, description }) => (
  <Reveal className="mb-12 max-w-3xl sm:mb-16">
    <SectionLabel index={index} eyebrow={eyebrow} />
    <h2 className="mt-5 text-balance font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
      {title} <Accent>{accent}</Accent>
    </h2>
    {description && (
      <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    )}
  </Reveal>
);

export default SectionHeading;
