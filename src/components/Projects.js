import React from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

// "How it works": the steps of the system, top to bottom.
const Flow = ({ steps }) => (
  <ol className="relative w-full">
    {steps.map((step, i) => (
      <li key={step} className="flex flex-col items-center">
        <span
          className={`w-full rounded-xl border px-4 py-3 text-center font-mono text-[13px] ${
            i === steps.length - 1
              ? 'border-accent/50 bg-accent/10 font-semibold text-accent'
              : 'border-line bg-surface text-fg/85'
          }`}
        >
          {step}
        </span>
        {i < steps.length - 1 && <FiArrowDown aria-hidden="true" className="my-1.5 text-accent" size={15} />}
      </li>
    ))}
  </ol>
);

// Each project: a wide numbered card with the story on one side and its flow on the other.
const Projects = () => (
  <section id="projects" className="section">
    <div className="wrap">
      <SectionHeading
        index="04"
        label="projects"
        title="Things I've"
        accent="built"
        description="Backend-first applications that automate real business work, from payroll to client compliance."
      />

      <div className="space-y-6">
        {portfolioData.projects.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal
              key={project.id}
              as="article"
              className={`group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-accent/40 ${
                flip ? 'lg:grid-cols-[22rem_1fr]' : 'lg:grid-cols-[1fr_22rem]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -top-6 select-none font-mono text-[9rem] font-bold leading-none text-fg/[0.04] ${
                  flip ? 'right-6' : 'right-6 lg:right-[23rem]'
                }`}
              >
                0{i + 1}
              </span>

              <div className={`relative p-6 sm:p-9 ${flip ? 'lg:order-2' : ''}`}>
                <p className="font-mono text-xs text-accent">
                  project <span className="text-muted">/</span> 0{i + 1}
                </p>
                <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{project.title}</h3>
                <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-fg/85">{project.tagline}</p>

                <ul className="mt-6 space-y-3">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-pretty leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-surface-2/60 px-3.5 py-1.5 font-mono text-xs font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`relative flex flex-col justify-center border-t border-line bg-surface-2/40 p-6 sm:p-8 lg:border-t-0 ${
                  flip ? 'lg:order-1 lg:border-r' : 'lg:border-l'
                }`}
              >
                <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_75%)]" />
                <p className="mono-label relative mb-4">How it works</p>
                <div className="relative">
                  <Flow steps={project.flow} />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
