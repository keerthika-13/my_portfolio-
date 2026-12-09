import React from 'react';
import { FiArrowDownLeft, FiArrowUpRight, FiCheck, FiPlus, FiShield } from 'react-icons/fi';

// Small illustrative UI previews for each project. Purely decorative, so each
// one is exposed to assistive tech as a single labelled image.

const TONES = {
  red: 'bg-red-500/10 text-red-600 ring-red-500/20 dark:text-red-400',
  amber: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-300',
  green: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
  blue: 'bg-accent/10 text-accent ring-accent/20',
};

const Badge = ({ tone, children }) => (
  <span className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${TONES[tone]}`}>
    {children}
  </span>
);

const Panel = ({ children, className = '' }) => (
  <div className={`w-full overflow-hidden rounded-xl border border-line bg-surface shadow-lg shadow-black/[0.03] dark:shadow-black/30 ${className}`}>
    {children}
  </div>
);

const PayrollVisual = () => (
  <div role="img" aria-label="Illustration of the payroll API calculating net pay" className="w-full space-y-3">
    <Panel>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 font-mono text-[11px] sm:text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <Badge tone="blue">POST</Badge>
          <span className="truncate text-fg">/api/payroll/calculate</span>
        </div>
        <Badge tone="green">200 OK</Badge>
      </div>
      <pre className="px-4 py-4 font-mono text-[11px] leading-relaxed text-muted sm:text-xs">
        <span className="text-muted/70">{'{'}</span>
        {'\n  '}
        <span className="text-accent">"employeeId"</span>: <span className="text-fg">"EMP-101"</span>,{'\n  '}
        <span className="text-accent">"monthlyCtc"</span>: <span className="text-fg">50000</span>,{'\n  '}
        <span className="text-accent">"lopDays"</span>: <span className="text-fg">2</span>
        {'\n'}
        <span className="text-muted/70">{'}'}</span>
      </pre>
    </Panel>
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'Monthly CTC', value: '₹50,000' },
        { label: 'LOP · 2 days', value: '−₹3,333' },
        { label: 'Net pay', value: '₹46,667', highlight: true },
      ].map((m) => (
        <Panel key={m.label} className={`p-3 sm:p-4 ${m.highlight ? 'border-accent/40 bg-accent/[0.06]' : ''}`}>
          <p className="text-[10px] font-medium uppercase tracking-wider text-muted sm:text-[11px]">{m.label}</p>
          <p className={`mt-1.5 font-mono text-sm font-semibold sm:text-base ${m.highlight ? 'text-accent' : 'text-fg'}`}>
            {m.value}
          </p>
        </Panel>
      ))}
    </div>
  </div>
);

const SCREENED = [
  { id: 'CL-20931', reason: 'Debarred list match', status: 'Blocked', tone: 'red' },
  { id: 'CL-44718', reason: 'MNRL match', status: 'Blocked', tone: 'red' },
  { id: 'CL-11802', reason: 'No trades in 2+ years', status: 'Dormant', tone: 'amber' },
  { id: 'CL-33027', reason: 'All checks passed', status: 'Active', tone: 'green' },
];

const DAILY_FILES = ['Trade status', 'Positions', 'Client mods', 'IPO', 'SGB'];

const ComplianceVisual = () => (
  <Panel>
    <div role="img" aria-label="Illustration of client screening results with blocked and active clients">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-xs">
        <span className="flex items-center gap-2 font-semibold text-fg">
          <FiShield className="text-accent" /> Client screening
        </span>
        <span className="font-mono text-[11px] text-muted">daily run</span>
      </div>
      <ul className="divide-y divide-line">
        {SCREENED.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-fg">{c.id}</p>
              <p className="truncate text-xs text-muted">{c.reason}</p>
            </div>
            <Badge tone={c.tone}>{c.status}</Badge>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 border-t border-line bg-surface-2/50 px-4 py-3">
        {DAILY_FILES.map((f) => (
          <span key={f} className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-[11px] text-muted ring-1 ring-inset ring-line">
            <FiCheck className="text-emerald-500" size={11} /> {f}
          </span>
        ))}
      </div>
    </div>
  </Panel>
);

const COURIERS = [
  { dir: 'in', title: 'Legal documents', meta: 'From head office', status: 'Received', tone: 'green' },
  { dir: 'out', title: 'Signed agreements', meta: 'To branch office', status: 'Dispatched', tone: 'blue' },
  { dir: 'in', title: 'Bank statements', meta: 'From bank', status: 'Received', tone: 'green' },
  { dir: 'out', title: 'Client KYC forms', meta: 'To registrar', status: 'In transit', tone: 'amber' },
];

const CourierVisual = () => (
  <Panel>
    <div role="img" aria-label="Illustration of the CourierDesk inbound and outbound log">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-xs">
        <div className="flex gap-1 rounded-lg bg-surface-2 p-1">
          <span className="rounded-md bg-surface px-2.5 py-1 font-semibold text-fg shadow-sm">All</span>
          <span className="px-2.5 py-1 text-muted">Inbound</span>
          <span className="hidden px-2.5 py-1 text-muted sm:inline">Outbound</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-fg px-2.5 py-1.5 font-semibold text-bg">
          <FiPlus size={12} /> New entry
        </span>
      </div>
      <ul className="divide-y divide-line">
        {COURIERS.map((c) => (
          <li key={c.title} className="flex items-center gap-3 px-4 py-3">
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                c.dir === 'in' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-accent/10 text-accent'
              }`}
            >
              {c.dir === 'in' ? <FiArrowDownLeft size={15} /> : <FiArrowUpRight size={15} />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-fg">{c.title}</p>
              <p className="truncate text-[11px] text-muted">{c.meta}</p>
            </div>
            <Badge tone={c.tone}>{c.status}</Badge>
          </li>
        ))}
      </ul>
    </div>
  </Panel>
);

export const PROJECT_VISUALS = {
  payroll: PayrollVisual,
  compliance: ComplianceVisual,
  courierdesk: CourierVisual,
};
