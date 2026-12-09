import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { FaJava } from 'react-icons/fa';
import { SiHibernate, SiPostgresql, SiSpringboot } from 'react-icons/si';
import HeroIllustration from './HeroIllustration';
import { socials } from './ui/socials';
import { EASE } from './ui/Reveal';

const CORE_STACK = [
  { name: 'Java', icon: FaJava, color: '#E76F00' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'Hibernate', icon: SiHibernate, color: 'rgb(var(--muted))' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const Hero = () => {
  const { name, role, intro, availability, resumeUrl, resumeFileName } = portfolioData;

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
            <span className="inline-flex items-center gap-2.5 rounded-full border border-success/25 bg-success/10 py-1.5 pl-3 pr-4 text-xs font-semibold text-success shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {availability}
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

          <motion.div variants={item} className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Core stack</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {CORE_STACK.map(({ name: tech, icon: Icon, color }) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-xs font-semibold text-fg/85"
                >
                  <Icon size={13} style={{ color }} className="dark:brightness-125" /> {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <HeroIllustration />
      </div>
    </section>
  );
};

export default Hero;
