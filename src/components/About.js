import React from 'react';
import {
  FiArrowRight,
  FiBriefcase,
  FiDatabase,
  FiDownload,
  FiMail,
  FiServer,
  FiUploadCloud,
  FiUser,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import CountUp from './ui/CountUp';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const FOCUS_ICONS = { api: FiServer, files: FiUploadCloud, data: FiDatabase };

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Wraps the given phrases in <strong> so the key facts stand out while reading.
const emphasise = (text, phrases, strongClass) => {
  const pattern = new RegExp(`(${phrases.map(escapeRegExp).join('|')})`, 'g');
  return text.split(pattern).map((part, i) =>
    phrases.includes(part) ? (
      <strong key={`${part}-${i}`} className={strongClass}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
};

// Borders for the stats band: a 2×2 grid on small screens, one row of 4 on large.
const statBorders = (i) =>
  [i % 2 === 0 ? 'border-r' : '', i < 2 ? 'border-b lg:border-b-0' : '', i === 1 ? 'lg:border-r' : ''].join(' ');

const About = () => {
  const { summary, summaryHighlights, stats, focusAreas, location, email, role, resumeUrl, resumeFileName } =
    portfolioData;

  const status = [
    ['Looking for', `${role} roles`],
    ['Notice period', 'Immediate joiner'],
    ['Based in', location],
  ];

  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:row-start-1">
            <SectionHeading
              icon={FiUser}
              eyebrow="About me"
              title="Turning business rules into"
              accent="reliable APIs"
            />
          </div>

          <Reveal className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:pt-14" delay={0.1}>
            <p className="text-pretty text-xl leading-relaxed text-fg/75 sm:text-2xl sm:leading-relaxed">
              {emphasise(summary[0], summaryHighlights, 'font-semibold text-fg')}
            </p>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {emphasise(summary[1], summaryHighlights, 'font-semibold text-fg/90')}
            </p>
          </Reveal>

          {/* open-to-work status card */}
          <Reveal
            delay={0.15}
            className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent/[0.12] via-surface to-surface p-6 sm:p-7 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:-mt-4 lg:self-start"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Open to work
              </span>
              <FiBriefcase className="text-accent/70" size={18} />
            </div>
            <dl className="mt-5 divide-y divide-line/70 text-sm">
              {status.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={resumeUrl} download={resumeFileName} className="btn-accent h-10 px-4">
                <FiDownload /> Resume
              </a>
              <a href={`mailto:${email}`} className="btn-secondary h-10 px-4">
                <FiMail /> Email me
              </a>
            </div>
          </Reveal>
        </div>

        {/* stats band */}
        <Reveal className="relative mt-14 overflow-hidden rounded-3xl border border-line bg-surface">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/[0.07] via-transparent to-accent-2/[0.07]"
          />
          <dl className="relative grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse justify-end border-line p-6 sm:p-8 ${statBorders(i)}`}
              >
                <dt className="mt-2 text-sm leading-snug text-muted">{stat.label}</dt>
                <dd className="flex items-baseline gap-1.5">
                  <span className="text-gradient font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    <CountUp value={stat.value} />
                  </span>
                  <span className="text-sm font-semibold text-fg/70">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* what I bring: request → process → persist */}
        <div className="mt-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="font-display text-2xl font-bold tracking-tight">What I bring to a backend team</h3>
            <p className="text-sm text-muted">Following the data from request to database</p>
          </Reveal>

          <ol className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {focusAreas.map((area, i) => {
              const Icon = FOCUS_ICONS[area.key];
              return (
                <Reveal
                  as="li"
                  key={area.key}
                  delay={0.1 * i}
                  className="group relative rounded-3xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> · {area.stage}
                    </span>
                  </div>
                  <h4 className="mt-7 font-display text-xl font-semibold tracking-tight">{area.title}</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{area.text}</p>

                  {i < focusAreas.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[22px] top-10 z-10 hidden h-7 w-7 place-items-center rounded-full border border-line bg-bg text-accent md:grid"
                    >
                      <FiArrowRight size={13} />
                    </span>
                  )}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
