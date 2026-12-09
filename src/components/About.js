import React, { useEffect, useState } from 'react';
import { FiCalendar, FiCheck, FiCopy, FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import photo from '../assets/image/keerthika A.jpg';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { socials } from './ui/socials';

const TILE_BARS = ['bg-accent', 'bg-accent-2', 'bg-success', 'bg-fg/60'];

const About = () => {
  const d = portfolioData;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(d.email);
      setCopied(true);
    } catch (e) {
      window.location.href = `mailto:${d.email}`;
    }
  };

  const info = [
    { icon: FiMapPin, label: 'Location', value: d.location },
    { icon: FiMail, label: 'Email', value: d.email, href: `mailto:${d.email}`, copy: true },
    { icon: FiPhone, label: 'Phone', value: d.phone, href: `tel:${d.phone.replace(/\s+/g, '')}` },
    { icon: LuGraduationCap, label: 'Education', value: 'B.E. Computer Science' },
    { icon: FiCalendar, label: 'Availability', value: 'Can join immediately', wide: true },
  ];

  const tiles = [
    ['5 months', 'Full-time experience'],
    ['3 projects', 'Built end to end'],
    ['8.3 CGPA', 'B.E. CSE'],
    ['3 certificates', 'HackerRank verified'],
  ];

  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading
          index="01"
          label="about"
          title="A little about"
          accent="me"
          description="I like turning business rules into backend services that are reliable, tested and easy to trust."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[21rem_1fr]">
          {/* profile card */}
          <Reveal className="tile flex flex-col items-center p-7 text-center">
            <div className="rounded-full bg-gradient-to-br from-accent to-accent-2 p-1">
              <img
                src={photo}
                alt={d.name}
                className="h-40 w-40 rounded-full border-4 border-surface object-cover object-top"
              />
            </div>
            <h3 className="mt-6 text-2xl font-extrabold tracking-tight">{d.name}</h3>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">{d.role}</p>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted">
              Five months of full-time work on applications a stock-broking firm uses every day.
            </p>
            <ul className="mt-6 flex gap-2">
              {socials.map(({ key, label, href, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface-2/60 text-muted transition hover:border-accent/50 hover:text-accent"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
            <a href={d.resumeUrl} download={d.resumeFileName} className="btn-outline mt-6 w-full">
              <FiDownload /> Download resume
            </a>
          </Reveal>

          <div className="grid min-w-0 gap-6">
            {/* info grid */}
            <Reveal delay={0.08} className="tile grid grid-cols-1 overflow-hidden sm:grid-cols-2">
              {info.map(({ icon: Icon, label, value, href, copy, wide }, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-4 border-line p-5 ${i > 0 ? 'border-t' : ''} ${
                    i === 1 ? 'sm:border-t-0' : ''
                  } ${i % 2 === 1 ? 'sm:border-l' : ''} ${wide ? 'sm:col-span-2' : ''}`}
                >
                  <span className="icon-box">
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="mono-label">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-all text-[15px] font-bold leading-snug hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 truncate font-bold">{value}</p>
                    )}
                  </div>
                  {copy && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:border-accent/50 hover:text-fg"
                      aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    >
                      {copied ? <FiCheck size={14} className="text-success" /> : <FiCopy size={14} />}
                    </button>
                  )}
                </div>
              ))}
            </Reveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_16rem]">
              {/* stat tiles */}
              <div className="grid grid-cols-2 gap-4">
                {tiles.map(([value, label], i) => (
                  <Reveal key={label} delay={0.05 * i} className="tile p-5">
                    <span className={`block h-1 w-6 rounded-full ${TILE_BARS[i]}`} />
                    <p className="mt-4 text-2xl font-extrabold tracking-tight">{value}</p>
                    <p className="mt-1 text-sm text-muted">{label}</p>
                  </Reveal>
                ))}
              </div>

              {/* mini terminal */}
              <Reveal delay={0.15} className="tile overflow-hidden">
                <div className="flex items-center gap-2 border-b border-line bg-surface-2/50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-1 font-mono text-xs text-muted">Main.java</span>
                  <span className="ml-auto font-mono text-xs text-success">running</span>
                </div>
                <div className="p-5 font-mono text-sm leading-7">
                  <p>
                    <span className="text-accent-2">void</span> <span className="text-accent">main</span>
                    <span className="text-muted">() {'{'}</span>
                  </p>
                  {['design', 'build', 'test', 'ship'].map((step) => (
                    <p key={step} className="pl-4 text-fg/85">
                      {step}
                      <span className="text-muted">();</span>
                    </p>
                  ))}
                  <p className="text-muted">{'}'}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
