import React, { useEffect, useState } from 'react';
import { FiArrowRight, FiCheck, FiCopy, FiDownload, FiMail, FiPhone, FiSend } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Window from './ui/Window';
import { socials } from './ui/socials';

const FIELD =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-fg placeholder:text-muted/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

const Direct = ({ icon: Icon, label, value, href, external, children }) => (
  <li className="flex gap-2">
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
  const [form, setForm] = useState({ name: '', company: '', message: '' });
  const [copied, setCopied] = useState(false);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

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

  // No backend: the form opens the visitor's own email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const from = [form.name.trim(), form.company.trim()].filter(Boolean).join(', ');
    const subject = `Opportunity for ${d.name}${form.company.trim() ? ` at ${form.company.trim()}` : ''}`;
    const body = `${form.message.trim()}\n\n— ${from}`;
    window.location.href = `mailto:${d.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
          <Window title="ContactController.java" right="@PostMapping" bodyClassName="p-5 sm:p-9">
            <p className="flex flex-wrap items-center gap-2 font-mono text-sm">
              <span className="rounded-md bg-accent/15 px-2 py-1 text-xs font-semibold text-accent">POST</span>
              <span className="text-fg/85">/api/contact</span>
              <span className="text-muted">Content-Type: application/json</span>
            </p>
            <p className="mt-2 font-mono text-sm text-success">✓ Endpoint is up. Fill in the request body below.</p>

            <div className="mt-7 grid grid-cols-1 gap-10 border-t border-dashed border-line pt-8 lg:grid-cols-[1fr_24rem]">
              <form onSubmit={onSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs text-accent">&quot;name&quot;</span>
                    <input required value={form.name} onChange={set('name')} autoComplete="name" className={FIELD} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs text-accent">&quot;company&quot;</span>
                    <input value={form.company} onChange={set('company')} autoComplete="organization" className={FIELD} />
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="mb-2 block font-mono text-xs text-accent">&quot;message&quot;</span>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="A role, a project, or just a hello."
                    className={`${FIELD} resize-y`}
                  />
                </label>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button type="submit" className="btn-accent">
                    <FiSend /> Send request
                  </button>
                  <p className="font-mono text-xs text-muted">Opens your email app, ready to send.</p>
                </div>
              </form>

              <div>
                <p className="mono-label">Or reach me directly</p>
                <ul className="mt-4 space-y-3">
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
                    <Direct key={key} icon={icon} label={label} value={href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} href={href} external />
                  ))}
                  <Direct icon={FiDownload} label="Resume" value="Download PDF" href={d.resumeUrl} external />
                </ul>
                <p aria-live="polite" className="mt-2 h-4 font-mono text-xs text-success">
                  {copied ? 'Email copied to clipboard' : ''}
                </p>
              </div>
            </div>
          </Window>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
