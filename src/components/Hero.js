import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCode, FiSend } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { EASE } from './ui/Reveal';

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// Types the text out once, like a terminal.
const Typed = ({ text, startDelay = 900 }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), 70);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, startDelay]);
  return (
    <>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-accent motion-safe:animate-blink" />
    </>
  );
};

const Chip = ({ className, children }) => (
  <div
    className={`absolute flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-surface/90 px-3 py-2 font-mono text-xs text-fg shadow-xl shadow-black/30 backdrop-blur motion-safe:animate-float ${className}`}
  >
    {children}
  </div>
);

// Shown until an illustration is added at public/hero-illustration.png.
const FallbackCard = () => {
  const d = portfolioData;
  const rows = [
    ['name', `"${d.name}"`],
    ['role', `"${d.role}"`],
    ['stack', '["Java", "Spring Boot", "SQL"]'],
    ['experience', '"5 months at Flattrade"'],
    ['location', `"${d.location}"`],
    ['openToWork', 'true'],
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-muted">Keerthika.java</span>
        <span className="ml-auto font-mono text-xs text-success">● running</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:p-6 sm:text-sm sm:leading-8">
        <span className="text-accent-2">public class</span> <span className="text-accent">Keerthika</span> {'{\n'}
        {rows.map(([k, v]) => (
          <span key={k}>
            {'  '}
            <span className="text-fg/90">{k}</span> <span className="text-muted">=</span>{' '}
            <span className={v === 'true' ? 'text-accent-2' : 'text-success'}>{v}</span>
            <span className="text-muted">;</span>
            {'\n'}
          </span>
        ))}
        {'}'}
      </pre>
    </div>
  );
};

const HeroVisual = () => {
  // Drop a picture at public/hero-illustration.png and it appears here automatically.
  const [hasImage, setHasImage] = useState(true);
  return (
    <motion.div {...rise(0.3)} className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div aria-hidden="true" className="absolute inset-8 -z-10 rounded-full bg-accent/20 blur-[90px]" />
      {hasImage ? (
        <img
          src={`${process.env.PUBLIC_URL}/hero-illustration.png`}
          alt="Illustration of Keerthika working at her desk"
          onError={() => setHasImage(false)}
          className="w-full rounded-3xl"
        />
      ) : (
        <div className="px-2 py-8 sm:px-6">
          <FallbackCard />
        </div>
      )}
      <Chip className="-top-1 left-0 sm:left-2">
        <span className="h-2 w-2 rounded-full bg-success" /> open to work
      </Chip>
      <Chip className="right-0 top-[42%] hidden [animation-delay:1.2s] sm:flex">
        <FiCode className="text-accent" /> PayrollService.java
      </Chip>
      <Chip className="-bottom-1 left-4 [animation-delay:2.1s] sm:left-10">
        Spring Boot <span className="text-accent">+</span> PostgreSQL
      </Chip>
    </motion.div>
  );
};

const Hero = () => {
  const { name, role, intro, location, experience } = portfolioData;
  const jar = `${name.split(' ')[0].toLowerCase()}.jar`;

  const facts = [
    ['location', location],
    ['lastRole', experience[0].company],
    ['focus', 'Java · Spring · SQL'],
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden pb-10 pt-32 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_30%,transparent_100%)]" />
        <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div className="absolute -right-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-accent-2/[0.1] blur-[130px]" />
      </div>

      <div className="wrap grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-10">
        <div>
          <motion.p {...rise(0)} className="font-mono text-sm">
            <span className="text-muted">~/portfolio $</span>{' '}
            <span className="font-semibold text-accent">java -jar</span> <span className="text-fg/80">{jar}</span>
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-4 bg-gradient-to-b from-fg to-fg/50 bg-clip-text pb-2 text-6xl font-extrabold leading-[0.95] tracking-[-0.06em] text-transparent sm:text-8xl"
          >
            {name}
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-4 font-mono text-xl text-accent sm:text-2xl">
            <span className="text-accent-2">@Role</span>
            <span className="text-muted">(&quot;</span>
            <Typed text={role} />
            <span className="text-muted">&quot;)</span>
          </motion.p>

          <motion.p
            {...rise(0.24)}
            className="mt-7 max-w-xl text-pretty border-l-2 border-accent/50 pl-5 text-lg leading-relaxed text-muted"
          >
            {intro}
          </motion.p>

          <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn-accent">
              <FiSend /> Let&apos;s connect
            </a>
            <a href="#projects" className="btn-outline group">
              View my work <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.dl {...rise(0.4)} className="mt-12 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line bg-surface/70 px-4 py-3 backdrop-blur">
                <dt className="font-mono text-[11px] text-accent">{label}</dt>
                <dd className="mt-1 text-sm font-bold">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
};

export default Hero;
