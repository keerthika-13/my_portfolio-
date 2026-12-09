import React from 'react';
import { motion } from 'framer-motion';
import Reveal, { EASE } from './Reveal';

// Small pill above each section title: icon + label.
export const Eyebrow = ({ icon: Icon, children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.08] py-1 pl-1 pr-3.5 text-xs font-semibold text-accent ${className}`}
  >
    {Icon && (
      <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15">
        <Icon size={12} />
      </span>
    )}
    {children}
  </span>
);

// Marker-style highlight that draws in under the words when scrolled into view.
export const Highlight = ({ children }) => (
  <motion.span
    className="highlight"
    initial={{ backgroundSize: '0% 0.36em' }}
    whileInView={{ backgroundSize: '100% 0.36em' }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
  >
    {children}
  </motion.span>
);

const SectionHeading = ({ icon, eyebrow, title, accent, after = '', description, center = false }) => (
  <Reveal className={`mb-12 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
    <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
    <h2 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
      {title} <Highlight>{accent}</Highlight>
      {after}
    </h2>
    {description && (
      <p className={`mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg ${center ? 'mx-auto' : ''}`}>
        {description}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
