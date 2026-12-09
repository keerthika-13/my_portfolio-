import React from 'react';
import { FaJava } from 'react-icons/fa';
import { FiBox, FiDatabase, FiFileText, FiGitBranch, FiLayers, FiLink, FiServer, FiShield, FiZap } from 'react-icons/fi';
import {
  SiCss3,
  SiGit,
  SiGithub,
  SiGo,
  SiHibernate,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSpringboot,
  SiVuedotjs,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const ACCENT = 'rgb(var(--accent))';

// Icon + brand colour for each skill.
const SKILLS = {
  Java: [FaJava, '#f89820'],
  SQL: [FiDatabase, ACCENT],
  Golang: [SiGo, '#00ADD8'],
  JavaScript: [SiJavascript, '#eab308'],
  'Collections Framework': [FiLayers, ACCENT],
  'Java 8 (Streams, Lambdas)': [FiZap, ACCENT],
  'Exception Handling': [FiShield, ACCENT],
  'File Handling': [FiFileText, ACCENT],
  'Spring Boot': [SiSpringboot, '#6DB33F'],
  'REST APIs': [FiServer, ACCENT],
  JDBC: [FiLink, ACCENT],
  'Hibernate (JPA)': [SiHibernate, '#bcae79'],
  PostgreSQL: [SiPostgresql, '#5b8def'],
  MySQL: [SiMysql, '#5d9bc7'],
  React: [SiReact, '#38bdf8'],
  'Vue.js': [SiVuedotjs, '#4FC08D'],
  HTML: [SiHtml5, '#E34F26'],
  CSS: [SiCss3, '#2f9be0'],
  Git: [SiGit, '#F05032'],
  GitHub: [SiGithub, 'rgb(var(--fg))'],
  Postman: [SiPostman, '#FF6C37'],
  'IntelliJ IDEA': [SiIntellijidea, '#fe5c8a'],
  'VS Code': [VscVscode, '#2b9bf0'],
  'Object-Oriented Programming': [FiBox, ACCENT],
  'Data Structures & Algorithms': [FiGitBranch, ACCENT],
};

const SkillTile = ({ name }) => {
  const [Icon, color] = SKILLS[name] || [FiBox, ACCENT];
  return (
    <li
      style={{ '--brand': color }}
      className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-line bg-surface px-3 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[color:var(--brand)] sm:w-36"
    >
      <span
        aria-hidden="true"
        className="absolute -top-8 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-[color:var(--brand)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
      />
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-[color:var(--brand)] transition-transform duration-300 group-hover:scale-110">
        <Icon size={24} />
      </span>
      <span className="text-[13px] font-bold leading-tight">{name}</span>
    </li>
  );
};

// Every skill is visible at once: one row per category, a tile per technology.
const Skills = () => {
  const { skills } = portfolioData;
  const total = skills.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading
          index="03"
          label="skills"
          title="My technical"
          accent="stack"
          description="The languages, frameworks and tools I use to design, build and test backend services."
        />

        <div className="overflow-hidden rounded-3xl border border-line bg-surface/40">
          {skills.map((group, i) => (
            <Reveal
              key={group.category}
              delay={0.04 * i}
              className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-line p-5 last:border-b-0 sm:p-7 lg:grid-cols-[13rem_1fr] lg:items-center"
            >
              <div className="flex items-baseline justify-between gap-3 lg:block">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="text-xl font-extrabold tracking-tight lg:mt-1">{group.category}</h3>
                <p className="font-mono text-xs text-muted lg:mt-1">
                  {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                {group.items.map((item) => (
                  <SkillTile key={item} name={item} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 font-mono text-xs text-muted">
          <span className="text-accent">{'//'}</span> {total} skills across {skills.length} areas
        </p>
      </div>
    </section>
  );
};

export default Skills;
