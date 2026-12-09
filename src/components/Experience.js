import React from 'react';
import { FiBriefcase, FiCalendar, FiCheck, FiClock } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container-x">
      <SectionHeading
        icon={FiBriefcase}
        eyebrow="Experience"
        title="Where I've"
        accent="worked"
        description="Hands-on, full-time work on internal applications used in daily operations at a stock-broking firm."
      />

      <div className="space-y-6">
        {portfolioData.experience.map((job) => (
          <Reveal
            key={`${job.company}-${job.period}`}
            className="overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-black/[0.04] dark:shadow-black/40"
          >
            <div className="grid grid-cols-1 md:grid-cols-[17rem_1fr]">
              {/* company panel */}
              <div className="relative border-b border-line bg-surface-2/30 p-7 md:border-b-0 md:border-r sm:p-8">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 font-display text-lg font-bold text-white shadow-lg shadow-indigo-600/25">
                    {job.company.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-tight">{job.company}</p>
                    <p className="text-sm text-muted">{job.companyNote}</p>
                  </div>
                </div>

                <dl className="mt-7 space-y-4 text-xs">
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.16em] text-muted/80">period</dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm text-fg/90">
                      <FiCalendar className="text-accent" /> {job.period}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.16em] text-muted/80">duration</dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm text-fg/90">
                      <FiClock className="text-accent" /> {job.duration} · full-time
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold uppercase tracking-[0.16em] text-muted/80">status</dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm text-success">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" /> completed
                    </dd>
                  </div>
                </dl>
              </div>

              {/* role details */}
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
                  <span className="chip border-accent/25 bg-accent/10 font-mono text-accent">{job.type}</span>
                </div>

                <ul className="relative mt-7 space-y-5 border-l border-dashed border-line pl-6">
                  {job.points.map((point) => (
                    <li key={point} className="relative leading-relaxed text-muted">
                      <span className="absolute -left-[2.05rem] top-0.5 grid h-5 w-5 place-items-center rounded-full border border-accent/30 bg-surface text-accent">
                        <FiCheck size={11} />
                      </span>
                      <span className="text-pretty">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-dashed border-line pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Tech used</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
