import React from 'react';
import { FiCheck, FiLayers } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { PROJECT_VISUALS } from './ProjectVisuals';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const Projects = () => (
  <section id="projects" className="section">
    <div className="container-x">
      <SectionHeading
        icon={FiLayers}
        eyebrow="Projects"
        title="Things I've"
        accent="built"
        description="Backend-first applications that automate real business processes, from payroll to client compliance."
      />

      <div className="space-y-6">
        {portfolioData.projects.map((project, idx) => {
          const Visual = PROJECT_VISUALS[project.id];
          const flip = idx % 2 === 1;

          return (
            <Reveal
              key={project.id}
              as="article"
              className="card group grid grid-cols-1 overflow-hidden shadow-2xl shadow-black/[0.03] transition-colors duration-300 hover:border-accent/30 dark:shadow-black/30 lg:grid-cols-2"
            >
              <div className={`flex flex-col p-7 sm:p-10 ${flip ? 'lg:order-2' : ''}`}>
                <div className="flex items-center gap-3 font-mono text-xs text-muted">
                  <span className="text-accent">{String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
                <p className="mt-3 text-pretty text-base leading-relaxed text-fg/80">{project.tagline}</p>

                <ul className="mt-6 space-y-3">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                        <FiCheck size={12} />
                      </span>
                      <span className="text-pretty">{point}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip font-mono">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`relative flex items-center border-t border-line bg-surface-2/50 p-5 sm:p-10 lg:border-t-0 ${
                  flip ? 'lg:order-1 lg:border-r' : 'lg:border-l'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                />
                <div className="relative w-full transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  {Visual && <Visual />}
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
