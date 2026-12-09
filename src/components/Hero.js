import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import HeroIllustration from './HeroIllustration';
import { socials } from './ui/socials';
import { EASE } from './ui/Reveal';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const Hero = () => {
  const { name, role, intro, availability, location, resumeUrl, resumeFileName, experience } = portfolioData;
  const latest = experience[0];

  const facts = [
    { label: 'Based in', value: location },
    { label: 'Latest role', value: `@ ${latest.company}` },
    { label: 'Stack', value: 'Java · Spring Boot · SQL' },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36">
      {/* Backdrop: faded grid + soft accent glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_35%,transparent_100%)]" />
        <div className="absolute -top-64 left-1/4 h-[36rem] w-[48rem] -translate-x-1/2 rounded-full bg-accent/[0.12] blur-3xl" />
        <div className="absolute -right-40 top-40 h-[30rem] w-[30rem] rounded-full bg-accent-2/[0.1] blur-3xl" />
      </div>

      <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-6">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-3 pr-4 font-mono text-xs text-muted shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {availability.toLowerCase()}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 bg-gradient-to-b from-fg via-fg to-fg/55 bg-clip-text pb-2 font-display text-5xl font-bold leading-[1] tracking-[-0.05em] text-transparent sm:text-7xl lg:text-[4.6rem]"
          >
            {name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-balance font-display text-2xl font-semibold leading-snug tracking-tight text-fg/90 sm:text-[1.9rem]"
          >
            {role} building reliable, <span className="text-gradient">scalable backend</span> services.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty border-l-2 border-accent/40 pl-5 text-base leading-relaxed text-muted sm:text-lg"
          >
            {intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-accent group">
              View my work
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={resumeUrl} download={resumeFileName} className="btn-secondary">
              <FiDownload /> Download resume
            </a>
            <div className="flex items-center gap-2 sm:ml-2">
              {socials.map(({ key, label, href, icon: Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-dashed border-line pt-7 sm:flex sm:flex-wrap sm:gap-x-10"
          >
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{f.label}</dt>
                <dd className="mt-1.5 text-sm font-semibold sm:text-base">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <HeroIllustration />
      </div>
    </section>
  );
};

export default Hero;
