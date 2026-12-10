import React, { useEffect, useState } from 'react';
import { FiArrowRight, FiCheck, FiCopy, FiDownload, FiMail, FiPhone } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Window from './ui/Window';
import { socials } from './ui/socials';

const Direct = ({ icon: Icon, label, value, href, external, className = '', children }) => (
  <li className={`flex gap-2 ${className}`}>
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex min-w-0 flex-1 items-center gap-4 rounded-xl border border-line bg-surface-2/40 p-4 transition hover:border-accent/40"
    >
      <span className="icon-box">
        <Icon size={17} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="mono-label block">{label}</span>
        <span className="mt-0.5 block break-all text-[15px] font-bold leading-snug">{value}</span>
      </span>
      <FiArrowRight className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent" />
    </a>
    {children}
  </li>
);

const Contact = () => {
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

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHeading
          index="06"
          label="contact"
          title="Let's get in"
          accent="touch"
          description="Have a Java Developer role, or just want to talk? I can join immediately."
        />

        <Reveal>
          <Window title="ContactController.java" right="@GetMapping" bodyClassName="p-5 sm:p-9">
            <p className="flex flex-wrap items-center gap-2 font-mono text-sm">
              <span className="rounded-md bg-accent/15 px-2 py-1 text-xs font-semibold text-accent">GET</span>
              <span className="text-fg/85">/api/contact</span>
              <span className="text-muted">Content-Type: application/json</span>
            </p>
            <p className="mt-2 font-mono text-sm text-success">
              ✓ {d.availability}. Reach me directly through any channel below.
            </p>

            <div className="mt-7 border-t border-dashed border-line pt-8">
              <p className="mono-label">Reach me directly</p>
              <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                <Direct icon={FiMail} label="Email" value={d.email} href={`mailto:${d.email}`}>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="grid w-12 shrink-0 place-items-center rounded-xl border border-line bg-surface-2/40 text-muted transition hover:border-accent/40 hover:text-fg"
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  >
                    {copied ? <FiCheck size={16} className="text-success" /> : <FiCopy size={16} />}
                  </button>
                </Direct>
                <Direct icon={FiPhone} label="Phone" value={d.phone} href={`tel:${d.phone.replace(/\s+/g, '')}`} />
                {socials.slice(0, 2).map(({ key, label, href, icon }) => (
                  <Direct
                    key={key}
                    icon={icon}
                    label={label}
                    value={href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    href={href}
                    external
                  />
                ))}
                <Direct
                  icon={FiDownload}
                  label="Resume"
                  value="Download PDF"
                  href={d.resumeUrl}
                  external
                  className="md:col-span-2"
                />
              </ul>
              <p aria-live="polite" className="mt-2 h-4 font-mono text-xs text-success">
                {copied ? 'Email copied to clipboard' : ''}
              </p>
            </div>
          </Window>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
