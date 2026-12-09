import React from 'react';
import {
  FiAward,
  FiBriefcase,
  FiDatabase,
  FiLayers,
  FiMail,
  FiMapPin,
  FiPhone,
  FiServer,
  FiUploadCloud,
} from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const FOCUS_ICONS = { api: FiServer, files: FiUploadCloud, data: FiDatabase };
// In the same order as portfolioData.stats: experience, projects, CGPA, certificates.
const STAT_ICONS = [FiBriefcase, FiLayers, LuGraduationCap, FiAward];

const About = () => {
  const { summary, stats, focusAreas, location, email, phone } = portfolioData;

  const facts = [
    { icon: FiMapPin, label: location },
    { icon: FiMail, label: email, href: `mailto:${email}` },
    { icon: FiPhone, label: phone, href: `tel:${phone.replace(/\s+/g, '')}` },
  ];

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="about" title="Turning business rules into" accent="reliable APIs" />

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="card flex flex-col justify-between p-7 sm:p-9 lg:col-span-3">
            <div className="space-y-5">
              {summary.map((para, i) => (
                <p
                  key={para.slice(0, 24)}
                  className={`text-pretty leading-relaxed ${i === 0 ? 'text-lg text-fg sm:text-xl' : 'text-base text-muted sm:text-lg'}`}
                >
                  {para}
                </p>
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
              {facts.map(({ icon: Icon, label, href }) => {
                const content = (
                  <>
                    <Icon className="shrink-0 text-accent" size={14} />
                    <span className="break-all">{label}</span>
                  </>
                );
                const cls =
                  'inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/60 px-3.5 py-2 text-sm text-muted transition';
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className={`${cls} hover:border-fg/20 hover:text-fg`}>
                        {content}
                      </a>
                    ) : (
                      <span className={cls}>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map((stat, i) => {
              const Icon = STAT_ICONS[i % STAT_ICONS.length];
              return (
                <Reveal
                  key={stat.label}
                  delay={0.08 * i}
                  className="card group relative flex flex-col justify-between overflow-hidden p-5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon size={18} />
                  </span>
                  <div className="mt-8">
                    <p className="flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{stat.value}</span>
                      <span className="font-mono text-xs font-medium text-accent">{stat.unit}</span>
                    </p>
                    <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {focusAreas.map((area, i) => {
            const Icon = FOCUS_ICONS[area.key];
            return (
              <Reveal
                key={area.key}
                delay={0.08 * i}
                className="card group p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{area.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
