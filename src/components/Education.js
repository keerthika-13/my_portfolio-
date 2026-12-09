import React from 'react';
import { FiArrowUpRight, FiAward } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const ColumnTitle = ({ icon: Icon, children }) => (
  <h3 className="mb-6 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
    <Icon className="text-accent" size={15} /> {children}
  </h3>
);

const Education = () => {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading index="05" eyebrow="education" title="Learning &" accent="credentials" />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <ColumnTitle icon={LuGraduationCap}>Education</ColumnTitle>
            <ol className="relative ml-2.5 space-y-4 border-l border-line pl-7 sm:pl-8">
              {education.map((edu, i) => (
                <Reveal as="li" key={edu.degree} delay={0.08 * i} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.4rem] top-7 grid h-5 w-5 place-items-center rounded-full border border-line bg-bg sm:-left-[2.65rem]"
                  >
                    <span className={`h-2 w-2 rounded-full ${i === 0 ? 'bg-accent' : 'bg-muted/50'}`} />
                  </span>
                  <div className="card p-6 transition-colors duration-300 hover:border-fg/15">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-muted">{edu.period}</p>
                        <h4 className="mt-2 text-lg font-semibold tracking-tight">{edu.degree}</h4>
                        {edu.field && <p className="text-sm font-medium text-fg/80">{edu.field}</p>}
                        <p className="mt-1.5 text-sm text-muted">{edu.institution}</p>
                      </div>
                      <span
                        className={`chip shrink-0 font-mono ${
                          i === 0 ? 'border-accent/25 bg-accent/10 text-accent' : ''
                        }`}
                      >
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-2">
            <ColumnTitle icon={FiAward}>Certifications</ColumnTitle>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <Reveal key={cert.title} delay={0.08 * i} className="card p-6 transition-colors duration-300 hover:border-fg/15">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <FiAward size={18} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-semibold leading-snug tracking-tight">{cert.title}</h4>
                      <p className="mt-0.5 text-sm text-muted">
                        {cert.issuer}
                        {cert.meta && <> · {cert.meta}</>}
                      </p>
                    </div>
                  </div>

                  {cert.description && <p className="mt-4 text-sm leading-relaxed text-muted">{cert.description}</p>}

                  {cert.badges && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cert.badges.map((b) => (
                        <li key={b} className="chip">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent"
                    >
                      {cert.linkLabel}
                      <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
