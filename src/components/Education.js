import React from 'react';
import { motion } from 'framer-motion';
import { FaJava } from 'react-icons/fa';
import { FiArrowUpRight, FiAward, FiCalendar, FiCheck, FiDatabase, FiMapPin } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { SiHackerrank, SiPython } from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import Reveal, { EASE } from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const scoreNumber = (score) => parseFloat(String(score).replace(/[^0-9.]/g, ''));

// "Higher Secondary Certificate (HSC)" → { name: "Higher Secondary Certificate", short: "HSC" }
const splitDegree = (degree) => {
  const m = degree.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? { name: m[1], short: m[2] } : { name: degree, short: '' };
};

/* ---------------- education ---------------- */

const CgpaRing = ({ score, max = 10 }) => {
  const value = scoreNumber(score);
  const r = 52;
  const circumference = 2 * Math.PI * r;
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="cgpa-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: 'rgb(var(--accent))' }} />
            <stop offset="100%" style={{ stopColor: 'rgb(var(--accent-2))' }} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" className="stroke-surface-2" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#cgpa-ring)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - value / max) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-4xl font-bold tracking-tight">{value}</p>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">CGPA / {max}</p>
        </div>
      </div>
    </div>
  );
};

const DegreeCard = ({ edu }) => (
  <Reveal className="relative isolate flex flex-col justify-center overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-9 lg:col-span-3">
    <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
    <LuGraduationCap
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-8 -right-6 -z-10 text-[11rem] text-accent/[0.06]"
    />
    <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
      <CgpaRing score={edu.score} />
      <div className="min-w-0">
        <span className="chip border-accent/25 bg-accent/10 text-accent">Undergraduate degree</span>
        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">{edu.degree}</h3>
        <p className="mt-1 font-medium text-fg/80">{edu.field}</p>
        <ul className="mt-5 space-y-2 text-sm text-muted">
          <li className="flex items-start gap-2">
            <FiMapPin className="mt-0.5 shrink-0 text-accent" /> {edu.institution}
          </li>
          <li className="flex items-center gap-2">
            <FiCalendar className="shrink-0 text-accent" /> {edu.period}
          </li>
        </ul>
      </div>
    </div>
  </Reveal>
);

const SchoolCard = ({ edu, delay }) => {
  const { name, short } = splitDegree(edu.degree);
  const pct = scoreNumber(edu.score);
  return (
    <Reveal delay={delay} className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{short}</p>
          <h4 className="mt-1.5 font-semibold leading-snug">{name}</h4>
          <p className="mt-1 text-sm text-muted">{edu.institution}</p>
        </div>
        <p className="font-display text-2xl font-bold tracking-tight">{edu.score}</p>
      </div>
      <div className="mt-6">
        <div className="h-2 overflow-hidden rounded-full bg-surface-2">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 + delay, ease: EASE }}
          />
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted">
          <FiCalendar className="text-accent" /> {edu.period}
        </p>
      </div>
    </Reveal>
  );
};

/* ---------------- certifications ---------------- */

const Seal = () => (
  <div className="relative isolate shrink-0" aria-hidden="true">
    <span className="absolute -bottom-3 left-2.5 -z-10 h-7 w-3.5 -rotate-[18deg] rounded-b-sm bg-orange-600" />
    <span className="absolute -bottom-3 right-2.5 -z-10 h-7 w-3.5 rotate-[18deg] rounded-b-sm bg-orange-500" />
    <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-amber-300 via-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/30 ring-4 ring-orange-400/20">
      <div className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-white/60">
        <FaJava size={22} />
      </div>
    </div>
  </div>
);

const CourseCertificate = ({ cert }) => (
  <Reveal className="rounded-3xl border border-line bg-surface p-2.5">
    <div className="relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-dashed border-accent/30 bg-gradient-to-br from-accent/[0.06] via-transparent to-transparent p-6 sm:p-8">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">Course certificate</p>
          <h4 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-[1.75rem]">{cert.title}</h4>
          <p className="mt-1 text-sm text-muted">
            {cert.issuer}
            {cert.meta && <> · {cert.meta}</>}
          </p>
        </div>
        <Seal />
      </div>

      <div aria-hidden="true" className="my-6 h-px bg-gradient-to-r from-line via-line to-transparent" />

      <p className="text-sm leading-relaxed text-muted">{cert.description}</p>
      {cert.topics && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {cert.topics.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto grid grid-cols-2 gap-8 pt-8">
        <div>
          <svg viewBox="0 0 120 28" className="h-7 w-28 text-accent" aria-hidden="true">
            <path
              d="M2 20 C 14 4, 22 4, 24 16 S 36 26, 44 12 S 58 2, 62 16 S 80 22, 92 10 S 110 8, 118 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-1 h-px bg-line" />
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Issued by</p>
          <p className="text-sm font-semibold">{cert.issuer}</p>
        </div>
        <div className="self-end text-right">
          <div className="h-px bg-line" />
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Duration</p>
          <p className="text-sm font-semibold">{cert.duration || cert.meta}</p>
        </div>
      </div>
    </div>
  </Reveal>
);

const BADGE_STYLE = {
  Java: { icon: FaJava, bg: 'linear-gradient(135deg, #f8a23c, #e76f00)' },
  SQL: { icon: FiDatabase, bg: 'linear-gradient(135deg, #60a5fa, #2563eb)' },
  Python: { icon: SiPython, bg: 'linear-gradient(135deg, #4b8bbe, #306998)' },
};

const HEXAGON = '[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]';

const BadgeCertificate = ({ cert }) => (
  <Reveal delay={0.1} className="flex flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
    <div className="flex items-center gap-3.5">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#00EA64]/15 text-[#00a347] dark:text-[#34ea80]">
        <SiHackerrank size={22} />
      </span>
      <div>
        <h4 className="font-display text-lg font-bold tracking-tight">{cert.title}</h4>
        <p className="text-sm text-muted">Skill certificates earned on {cert.issuer}</p>
      </div>
    </div>

    <ul className="mb-7 mt-7 grid grid-cols-3 gap-3">
      {cert.badges.map((b) => {
        const style = BADGE_STYLE[b.name] || BADGE_STYLE.SQL;
        const Icon = style.icon;
        return (
          <li
            key={b.name}
            className="group flex flex-col items-center rounded-2xl border border-line bg-surface-2/50 px-2 pb-4 pt-5 text-center transition-colors hover:border-accent/40"
          >
            <span
              className={`grid h-[4.5rem] w-16 place-items-center text-white transition-transform duration-300 group-hover:scale-105 ${HEXAGON}`}
              style={{ background: style.bg }}
            >
              <Icon size={24} />
            </span>
            <p className="mt-3 font-semibold">{b.name}</p>
            <p className="text-xs text-muted">{b.level}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-success">
              <FiCheck size={11} /> Verified
            </span>
          </li>
        );
      })}
    </ul>

    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
      <p className="text-sm text-muted">
        <span className="font-display text-lg font-bold text-fg">{cert.badges.length}</span> verified certificates
      </p>
      {cert.link && (
        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn-secondary group h-10 px-4">
          View profile
          <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  </Reveal>
);

/* ---------------- section ---------------- */

const Education = () => {
  const { education, certifications } = portfolioData;
  const [degree, ...schools] = education;
  const course = certifications.find((c) => c.topics);
  const badges = certifications.find((c) => c.badges);

  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading icon={LuGraduationCap} eyebrow="Education" title="Learning &" accent="credentials" />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <DegreeCard edu={degree} />
          <div className="grid gap-4 lg:col-span-2">
            {schools.map((edu, i) => (
              <SchoolCard key={edu.degree} edu={edu} delay={0.1 * (i + 1)} />
            ))}
          </div>
        </div>

        <Reveal className="mb-6 mt-16 flex items-center gap-4">
          <h3 className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
            <FiAward className="text-accent" /> Certifications
          </h3>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {course && <CourseCertificate cert={course} />}
          {badges && <BadgeCertificate cert={badges} />}
        </div>
      </div>
    </section>
  );
};

export default Education;
