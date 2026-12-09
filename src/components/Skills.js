import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaJava } from 'react-icons/fa';
import {
  FiBox,
  FiChevronDown,
  FiDatabase,
  FiFileText,
  FiFolder,
  FiGitBranch,
  FiLayers,
  FiLink,
  FiServer,
  FiShield,
  FiZap,
} from 'react-icons/fi';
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

// [icon, colour, showInMarquee]
const SKILL_ICONS = {
  'Collections Framework': [FiLayers, ACCENT],
  'Java 8 Streams & Lambdas': [FiZap, ACCENT],
  'Exception Handling': [FiShield, ACCENT],
  'File Handling': [FiFileText, ACCENT],
  Java: [FaJava, '#E76F00', true],
  SQL: [FiDatabase, ACCENT, true],
  Golang: [SiGo, '#00ADD8', true],
  JavaScript: [SiJavascript, '#E0B800', true],
  'Spring Boot': [SiSpringboot, '#6DB33F', true],
  'REST APIs': [FiServer, ACCENT, true],
  JDBC: [FiLink, ACCENT],
  'Hibernate (JPA)': [SiHibernate, 'rgb(var(--muted))', true],
  PostgreSQL: [SiPostgresql, '#4169E1', true],
  MySQL: [SiMysql, '#4479A1', true],
  React: [SiReact, '#38BDF8', true],
  'Vue.js': [SiVuedotjs, '#4FC08D', true],
  HTML: [SiHtml5, '#E34F26', true],
  CSS: [SiCss3, '#1572B6', true],
  Git: [SiGit, '#F05032', true],
  GitHub: [SiGithub, 'rgb(var(--fg))', true],
  Postman: [SiPostman, '#FF6C37', true],
  'IntelliJ IDEA': [SiIntellijidea, '#FE315D', true],
  'VS Code': [VscVscode, '#007ACC', true],
  'Object-Oriented Programming': [FiBox, ACCENT],
  'Data Structures & Algorithms': [FiGitBranch, ACCENT],
};

const toConstant = (name) =>
  name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

const KW = 'text-violet-600 dark:text-violet-300';
const TYPE = 'text-sky-700 dark:text-sky-300';
const CONST = 'text-amber-700 dark:text-amber-300';
const PUNCT = 'text-muted';
const COMMENT = 'italic text-muted/70';

const CodeView = ({ group }) => {
  const lines = [
    [[KW, 'package '], ['text-fg', 'skills'], [PUNCT, ';']],
    [],
    [[COMMENT, `// ${group.blurb}`]],
    [[KW, 'public enum '], [TYPE, group.file], [KW, ' implements '], [TYPE, 'Skill'], [PUNCT, ' {']],
    ...group.items.map((item, i) => [
      ['', '    '],
      [CONST, toConstant(item.name)],
      [PUNCT, i < group.items.length - 1 ? ',' : ';'],
    ]),
    [[PUNCT, '}']],
  ];

  return (
    <pre className="no-scrollbar overflow-x-auto px-4 py-5 font-mono text-[11.5px] leading-7 sm:px-6 sm:text-[13px]">
      {lines.map((tokens, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.03 * i, duration: 0.25 }}
          className="flex"
        >
          <span className="mr-5 w-5 shrink-0 select-none text-right text-muted/40">{i + 1}</span>
          <code className="whitespace-pre">
            {tokens.map(([cls, text], j) => (
              <span key={j} className={cls}>
                {text}
              </span>
            ))}
          </code>
        </motion.div>
      ))}
    </pre>
  );
};

const SkillTile = ({ item, index }) => {
  const [Icon, color] = SKILL_ICONS[item.name] || [FiBox, ACCENT];
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + 0.05 * index, duration: 0.3 }}
      className="group flex items-center gap-3.5 rounded-xl border border-line bg-surface-2/50 p-3 transition duration-200 hover:-translate-y-0.5 hover:border-fg/20 hover:bg-surface"
    >
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-surface transition-transform duration-200 group-hover:scale-110 dark:brightness-150"
        style={{ color }}
      >
        <Icon size={19} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{item.name}</span>
        <span className="block truncate text-xs text-muted">{item.note}</span>
      </span>
    </motion.li>
  );
};

const Marquee = () => {
  const names = portfolioData.skills.flatMap((g) => g.items.map((i) => i.name)).filter((n) => SKILL_ICONS[n]?.[2]);
  const row = [...names, ...names];
  return (
    <div
      aria-hidden="true"
      className="relative mt-8 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
    >
      <ul className="flex w-max animate-marquee gap-3 pr-3 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row.map((name, i) => {
          const [Icon, color] = SKILL_ICONS[name];
          return (
            <li
              key={`${name}-${i}`}
              className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 font-mono text-xs text-muted"
            >
              <Icon size={14} style={{ color }} className="dark:brightness-150" />
              {name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const Skills = () => {
  const { skills } = portfolioData;
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const group = skills[active];
  const total = skills.reduce((n, g) => n + g.items.length, 0);

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + skills.length) % skills.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="skills"
          title="Built on a"
          accent="Java-first stack"
          description="Open a file to see what I work with, and where I've actually used it."
        />

        <Reveal className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/[0.04] dark:shadow-black/40">
          {/* window title bar */}
          <div className="flex items-center gap-2 border-b border-line bg-surface-2/60 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate font-mono text-xs text-muted">~/keerthika/src/skills</span>
            <span className="ml-auto hidden items-center gap-2 font-mono text-[11px] text-success sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> build successful
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[15.5rem_1fr]">
            {/* explorer */}
            <div className="min-w-0 border-b border-line bg-surface-2/30 lg:border-b-0 lg:border-r">
              <p className="hidden px-5 pb-2 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted lg:block">
                Explorer
              </p>
              <p className="hidden items-center gap-1.5 px-4 pb-1.5 font-mono text-[13px] text-fg/80 lg:flex">
                <FiChevronDown size={14} className="text-muted" />
                <FiFolder size={14} className="text-accent" /> skills
              </p>
              <div
                role="tablist"
                aria-label="Skill categories"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-4 lg:pt-0"
              >
                {skills.map((g, i) => {
                  const selected = i === active;
                  return (
                    <button
                      key={g.file}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`skill-tab-${i}`}
                      aria-selected={selected}
                      aria-controls="skill-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(i)}
                      className={`relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left font-mono text-[13px] transition-colors lg:pl-8 ${
                        selected ? 'text-fg' : 'text-muted hover:text-fg'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="skill-tab"
                          className="absolute inset-0 rounded-lg bg-accent/10 ring-1 ring-inset ring-accent/25"
                          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        />
                      )}
                      <FaJava className="relative shrink-0 text-[#E76F00]" size={14} />
                      <span className="relative">{g.file}.java</span>
                      <span className="relative ml-auto hidden rounded-md bg-surface-2 px-1.5 py-0.5 text-[10px] leading-none text-muted lg:inline">
                        {g.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* editor */}
            <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} className="min-w-0">
              <div className="flex items-stretch border-b border-line bg-surface-2/40">
                <span className="flex items-center gap-2 border-b-2 border-r border-b-accent border-r-line bg-surface px-4 py-2.5 font-mono text-xs text-fg">
                  <FaJava className="text-[#E76F00]" /> {group.file}.java
                </span>
                <span className="ml-auto hidden items-center px-4 font-mono text-[11px] text-muted sm:flex">
                  {total} skills · {skills.length} files
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={group.file}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <CodeView group={group} />
                  <div className="border-t border-line px-4 py-5 sm:px-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {group.category} <span className="text-accent">·</span> where I&apos;ve used it
                    </p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {group.items.map((item, i) => (
                        <SkillTile key={item.name} item={item} index={i} />
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Marquee />
      </div>
    </section>
  );
};

export default Skills;
