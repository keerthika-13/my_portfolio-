import React from 'react';
import { FiCalendar, FiCheckCircle, FiClock, FiDatabase, FiServer } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

// A short heading + icon for each resume point, in order.
const POINT_META = [
  { icon: FiServer, title: 'REST APIs' },
  { icon: FiDatabase, title: 'Data & file uploads' },
  { icon: FiCheckCircle, title: 'Testing & teamwork' },
];

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <SectionHeading
        index="02"
        label="experience"
        title="Where I've"
        accent="worked"
        description="Full-time, hands-on work on internal applications used in daily operations."
      />

      {portfolioData.experience.map((job) => (
        <Reveal key={job.company} as="article" className="overflow-hidden rounded-3xl border border-line bg-surface">
          {/* header band */}
          <div className="relative isolate flex flex-col gap-6 overflow-hidden border-b border-line p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div aria-hidden="true" className="absolute -left-20 -top-28 -z-10 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
            <div className="flex items-center gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-3xl font-extrabold text-[rgb(var(--on-accent))]">
                {job.company.charAt(0)}
              </span>
              <div>
                <h3 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{job.role}</h3>
                <p className="mt-1.5 text-lg text-muted">
                  <span className="font-bold text-accent">{job.company}</span> · {job.companyNote}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 font-mono text-xs">
              <li className="flex items-center gap-2 rounded-full border border-line bg-surface-2/60 px-3.5 py-2">
                <FiCalendar className="text-accent" /> {job.period}
              </li>
              <li className="flex items-center gap-2 rounded-full border border-line bg-surface-2/60 px-3.5 py-2">
                <FiClock className="text-accent" /> 5 months
              </li>
              <li className="rounded-full border border-accent/40 bg-accent/10 px-3.5 py-2 font-semibold text-accent">
                {job.type}
              </li>
            </ul>
          </div>

          {/* what I did: one column per resume point */}
          <ol className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {job.points.map((point, i) => {
              const { icon: Icon, title } = POINT_META[i] || POINT_META[0];
              return (
                <li key={point} className="group relative p-6 transition-colors duration-300 hover:bg-accent/[0.04] sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="icon-box h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-4xl font-bold text-fg/[0.07]">0{i + 1}</span>
                  </div>
                  <h4 className="mt-6 text-xl font-extrabold tracking-tight">{title}</h4>
                  <p className="mt-2.5 text-pretty leading-relaxed text-muted">{point}</p>
                </li>
              );
            })}
          </ol>

          {/* stack */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line bg-surface-2/40 px-6 py-5 sm:px-9">
            <p className="mono-label">Worked with</p>
            <ul className="flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Experience;
