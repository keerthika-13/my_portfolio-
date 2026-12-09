import React from 'react';
import { FiArrowUpRight, FiAward } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Window from './ui/Window';

const Education = () => {
  const { education, certifications } = portfolioData;
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHeading index="05" label="education" title="Education &" accent="certificates" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <Window title="Education.java" right="3 records" className="h-full" bodyClassName="p-5 sm:p-6">
              <ol className="relative space-y-4 border-l border-dashed border-line pl-6">
                {education.map((edu, i) => (
                  <li key={edu.degree} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[1.85rem] top-5 h-2.5 w-2.5 rounded-full ${
                        i === 0 ? 'bg-accent ring-4 ring-accent/20' : 'bg-line'
                      }`}
                    />
                    <div className="rounded-xl border border-line bg-surface-2/40 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-bold leading-snug">{edu.degree}</h3>
                        <span className="shrink-0 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                          {edu.score}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-muted">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs text-muted/80">{edu.period}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Window>
          </Reveal>

          <Reveal delay={0.1}>
            <Window title="Certificates.java" right="verified" className="h-full" bodyClassName="space-y-4 p-5 sm:p-6">
              {certifications.map((cert) => (
                <div key={cert.title} className="rounded-xl border border-line bg-surface-2/40 p-5">
                  <div className="flex items-start gap-4">
                    <span className="icon-box">
                      <FiAward size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="mono-label text-accent">{cert.issuer}</p>
                      <h3 className="mt-1 text-lg font-bold leading-snug">{cert.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{cert.detail}</p>
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1 font-mono text-sm font-semibold text-accent hover:underline"
                        >
                          {cert.linkLabel} <FiArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </Window>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Education;
