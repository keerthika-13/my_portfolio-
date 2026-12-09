import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiPhone } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import { Accent, SectionLabel } from './ui/SectionHeading';
import { socials } from './ui/socials';

const Contact = () => {
  const { email, phone, resumeUrl, resumeFileName } = portfolioData;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch (e) {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,#000_20%,transparent_100%)]" />
            <div className="absolute -bottom-40 left-1/2 h-80 w-[44rem] max-w-[140%] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
          </div>

          <SectionLabel index="06" eyebrow="contact" className="justify-center" />
          <h2 className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            Let&apos;s work <Accent>together</Accent>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            I'm looking for a Java Developer role and can join immediately. Email is the quickest way to reach me.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="flex w-full max-w-sm items-center rounded-full bg-fg p-1 pl-1 text-bg shadow-lg shadow-fg/10 sm:w-auto sm:max-w-none">
              <a
                href={`mailto:${email}`}
                className="inline-flex min-w-0 flex-1 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-bg/10"
              >
                <FiMail className="shrink-0" />
                <span className="truncate">{email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg/10 transition hover:bg-bg/20"
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
              </button>
            </div>
            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="btn-secondary h-11">
              <FiPhone /> {phone}
            </a>
          </div>
          <p aria-live="polite" className="mt-3 h-5 text-xs text-success">
            {copied ? 'Email copied to clipboard' : ''}
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {socials.map(({ key, label, href, icon: Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/60 px-4 py-2 text-sm font-medium text-muted transition hover:border-fg/20 hover:text-fg"
                >
                  <Icon size={14} />
                  {label}
                  <FiArrowUpRight
                    size={13}
                    className="opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
            <li>
              <a
                href={resumeUrl}
                download={resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/15"
              >
                <FiDownload size={14} /> Resume
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
