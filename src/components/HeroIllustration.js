import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiCheck, FiCode } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { EASE } from './ui/Reveal';

// Hand-drawn SVG scene: a developer (seen from behind, navy blazer, long hair)
// at a desk writing Java, with her framed Java certificate on the wall. Wall/desk colours use theme tokens so it works in
// light and dark mode; the monitor, laptop and chair stay dark like real hardware.

// Each line: [indent level, [[x offset, width, colour], ...]] — abstract "code" bars.
const CODE_LINES = [
  [0, [[0, 66, '#fbbf24']]],
  [0, [[0, 40, '#c4b5fd'], [44, 36, '#c4b5fd'], [84, 96, '#7dd3fc'], [184, 8, '#a1a1aa']]],
  [0, []],
  [1, [[0, 28, '#c4b5fd'], [32, 46, '#7dd3fc'], [82, 54, '#93c5fd'], [140, 64, '#a1a1aa']]],
  [2, [[0, 36, '#c4b5fd'], [40, 74, '#d4d4d8'], [118, 42, '#6ee7b7']]],
  [2, [[0, 54, '#7dd3fc'], [58, 86, '#d4d4d8']]],
  [2, [[0, 40, '#c4b5fd'], [44, 104, '#93c5fd']]],
  [1, [[0, 8, '#a1a1aa']]],
  [1, [[0, 120, '#52525b']]],
  [0, [[0, 8, '#a1a1aa']]],
];

const LAPTOP_BARS = [20, 30, 24, 38, 33, 48];

const Chip = ({ className, delay, children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5, delay: delay + 0.6, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-surface/90 px-3 py-2 font-mono text-[11px] font-medium text-fg shadow-xl shadow-black/10 backdrop-blur-xl sm:text-xs"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

const SpeechBubble = ({ className, delay, children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      className={`absolute origin-bottom-right ${className}`}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5, delay: delay + 0.6, repeat: Infinity, ease: 'easeInOut' }}
        className="whitespace-nowrap rounded-2xl rounded-br-sm bg-gradient-to-br from-indigo-500 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xl shadow-indigo-600/30 sm:text-sm"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

const HeroIllustration = () => {
  const reduce = useReducedMotion();
  const firstName = portfolioData.name.split(' ')[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.25, ease: EASE }}
      className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />

      <svg
        viewBox="0 0 600 540"
        className="h-auto w-full"
        role="img"
        aria-label="Illustration of a developer at a desk writing Java code"
      >
        <defs>
          <filter id="hero-glow" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <linearGradient id="hero-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="hero-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#11131d" />
            <stop offset="100%" stopColor="#0a0b12" />
          </linearGradient>
        </defs>

        {/* floor shadow */}
        <ellipse cx="300" cy="530" rx="270" ry="8" className="fill-fg/[0.06]" />

        {/* ---------- wall: framed Java certificate (sits clear of the monitor) ---------- */}
        <g>
          <rect x="22" y="22" width="122" height="98" rx="6" fill="#a87a52" />
          <rect x="22" y="22" width="122" height="98" rx="6" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="2" />
          <rect x="29" y="29" width="108" height="84" rx="3" className="fill-surface" />
          <rect
            x="34"
            y="34"
            width="98"
            height="74"
            rx="2"
            fill="none"
            className="stroke-accent/40"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <text
            x="83"
            y="51"
            textAnchor="middle"
            fontFamily="Sora, Inter, sans-serif"
            fontSize="7"
            fontWeight="700"
            letterSpacing="2"
            className="fill-accent"
          >
            CERTIFICATE
          </text>
          <text
            x="83"
            y="65"
            textAnchor="middle"
            fontFamily="Sora, Inter, sans-serif"
            fontSize="9"
            fontWeight="700"
            className="fill-fg"
          >
            Java Development
          </text>
          <rect x="56" y="72" width="54" height="2.5" rx="1.25" className="fill-muted/40" />
          <rect x="63" y="78" width="40" height="2.5" rx="1.25" className="fill-muted/30" />
          <path d="M42 98 q5 -8 10 -1 t10 -3 t8 1" className="stroke-fg/50" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <rect x="40" y="102" width="36" height="1.2" className="fill-muted/40" />
          {/* seal */}
          <path d="M114 101 l-4 11 l5 -2.5 l2.5 4 z" fill="#ea580c" />
          <path d="M122 101 l4 11 l-5 -2.5 l-2.5 4 z" fill="#f97316" />
          <circle cx="118" cy="96" r="9.5" fill="#f59e0b" />
          <circle cx="118" cy="96" r="6.5" fill="none" stroke="#fff" strokeOpacity="0.75" strokeDasharray="2 2" />
        </g>

        {/* ---------- wall: clock ---------- */}
        <g>
          <circle cx="500" cy="72" r="40" className="fill-surface stroke-line" strokeWidth="4" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x="499"
              y="38"
              width="2"
              height={i % 3 === 0 ? 8 : 4}
              rx="1"
              className={i % 3 === 0 ? 'fill-fg/70' : 'fill-muted/50'}
              transform={`rotate(${i * 30} 500 72)`}
            />
          ))}
          <rect x="498.5" y="54" width="3" height="20" rx="1.5" className="fill-fg" transform="rotate(-50 500 72)" />
          <rect x="499" y="44" width="2" height="30" rx="1" className="fill-fg/80">
            {!reduce && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="40 500 72"
                to="400 500 72"
                dur="40s"
                repeatCount="indefinite"
              />
            )}
          </rect>
          <circle cx="500" cy="72" r="4" className="fill-accent" />
        </g>

        {/* ---------- wall: sticky notes ---------- */}
        <g transform="rotate(6 486 178)">
          <rect x="462" y="154" width="50" height="48" rx="4" fill="#fde047" />
          <text x="470" y="172" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700" fill="#713f12">
            TODO
          </text>
          <rect x="470" y="180" width="32" height="3" rx="1.5" fill="#a16207" opacity="0.6" />
          <rect x="470" y="188" width="24" height="3" rx="1.5" fill="#a16207" opacity="0.6" />
        </g>
        <g transform="rotate(-5 520 230)">
          <rect x="498" y="208" width="44" height="42" rx="4" fill="#f9a8d4" />
          <path d="M508 229 l6 6 l12 -13" stroke="#831843" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* ---------- monitor ---------- */}
        <g>
          <rect x="288" y="306" width="24" height="86" rx="4" fill="#232738" />
          <rect x="240" y="388" width="120" height="12" rx="6" fill="#2b3044" />
          <rect x="146" y="116" width="308" height="194" rx="14" fill="#1b1e2b" />
          <rect x="154" y="124" width="292" height="178" rx="9" fill="url(#hero-screen)" />
          <circle cx="168" cy="137" r="3.5" fill="#ff5f57" />
          <circle cx="180" cy="137" r="3.5" fill="#febc2e" />
          <circle cx="192" cy="137" r="3.5" fill="#28c840" />
          <text x="206" y="140" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717a">
            PayrollService.java
          </text>
          <rect x="154" y="148" width="292" height="1" fill="#ffffff" opacity="0.06" />

          {CODE_LINES.map(([indent, segments], i) => {
            const y = 160 + i * 13;
            return (
              <motion.g
                key={y}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.4 }}
              >
                <rect x="164" y={y} width="8" height="5" rx="2" fill="#3f3f46" />
                {segments.map(([offset, w, color]) => (
                  <rect
                    key={offset}
                    x={186 + indent * 14 + offset}
                    y={y}
                    width={w}
                    height="5"
                    rx="2.5"
                    fill={color}
                    opacity="0.9"
                  />
                ))}
              </motion.g>
            );
          })}
          <rect
            x="366"
            y={160 + 6 * 13 - 1.5}
            width="2"
            height="8"
            fill="#e4e4e7"
            className={reduce ? '' : 'animate-blink'}
          />
        </g>

        {/* ---------- desk ---------- */}
        <g>
          <rect x="40" y="414" width="12" height="118" rx="3" className="fill-line" />
          <rect x="548" y="414" width="12" height="118" rx="3" className="fill-line" />
          <rect x="20" y="398" width="560" height="18" rx="6" className="fill-surface-2 stroke-line" strokeWidth="2" />
          <rect x="34" y="414" width="532" height="3" rx="1.5" className="fill-accent" filter="url(#hero-glow)" />
          <rect x="34" y="414" width="532" height="2" rx="1" className="fill-accent" opacity="0.9" />
        </g>

        {/* ---------- laptop with a payroll chart ---------- */}
        <g>
          <rect x="40" y="304" width="130" height="88" rx="8" fill="#1b1e2b" />
          <rect x="45" y="309" width="120" height="78" rx="5" fill="#0c0e16" />
          <text x="55" y="324" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600" fill="#a1a1aa">
            Payroll
          </text>
          <circle cx="152" cy="321" r="3" fill="#34d399" />
          <rect x="55" y="378" width="100" height="1" fill="#ffffff" opacity="0.12" />
          {LAPTOP_BARS.map((h, i) => (
            <motion.rect
              key={i}
              x={57 + i * 16}
              width="10"
              rx="2"
              fill="url(#hero-bar)"
              initial={{ height: 0, y: 378 }}
              animate={{ height: h, y: 378 - h }}
              transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: EASE }}
            />
          ))}
          <path d="M28 392 L182 392 L176 400 L34 400 Z" fill="#2b3044" />
        </g>

        {/* ---------- coffee mug with steam ---------- */}
        <g>
          {[464, 476, 488].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 344 q-6 -9 0 -18 q6 -9 0 -18`}
              className="stroke-muted"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              initial={{ opacity: 0 }}
              animate={reduce ? { opacity: 0.35 } : { opacity: [0, 0.5, 0], y: [4, -6, -12] }}
              transition={reduce ? undefined : { duration: 3, delay: i * 0.8, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
          <path d="M498 362 q18 0 18 14 q0 14 -18 14" className="stroke-line" strokeWidth="6" fill="none" />
          <rect x="452" y="352" width="48" height="48" rx="9" className="fill-surface stroke-line" strokeWidth="2" />
          <text
            x="476"
            y="380"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fontWeight="800"
            fill="#E76F00"
          >
            JAVA
          </text>
        </g>

        {/* ---------- desk plant ---------- */}
        <g>
          <ellipse cx="538" cy="346" rx="8" ry="22" fill="#22c55e" transform="rotate(-28 538 346)" />
          <ellipse cx="556" cy="336" rx="9" ry="28" fill="#16a34a" transform="rotate(10 556 336)" />
          <ellipse cx="546" cy="330" rx="7" ry="24" fill="#4ade80" transform="rotate(-8 546 330)" />
          <ellipse cx="568" cy="352" rx="7" ry="18" fill="#22c55e" transform="rotate(42 568 352)" />
          <path d="M528 368 L572 368 L566 400 L534 400 Z" className="fill-accent" />
          <rect x="526" y="364" width="48" height="8" rx="3" className="fill-accent" opacity="0.85" />
        </g>

        {/* ---------- developer, seen from behind ---------- */}
        <g>
          {/* blazer shoulders */}
          <path d="M224 430 L224 376 Q228 346 262 338 L338 338 Q372 346 376 376 L376 430 Z" fill="#1e2a5c" />
          <path d="M300 340 L300 430" stroke="#16204a" strokeWidth="2" />
          {/* ears */}
          <ellipse cx="266" cy="302" rx="4.5" ry="8" fill="#b97a56" />
          <ellipse cx="334" cy="302" rx="4.5" ry="8" fill="#b97a56" />
          {/* long hair falling down the back */}
          <path d="M268 296 Q262 350 276 400 L324 400 Q338 350 332 296 Z" fill="#1a1411" />
          {/* head */}
          <ellipse cx="300" cy="294" rx="34" ry="40" fill="#1f1814" />
          {/* centre parting + soft strands so the hair reads as hair */}
          <path d="M300 256 L300 286" stroke="#3a2c24" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M288 262 Q280 296 284 330" stroke="#33261f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M312 262 Q320 296 316 330" stroke="#33261f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M284 266 Q292 259 299 258" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>

        {/* ---------- chair ---------- */}
        <g>
          <rect x="294" y="490" width="12" height="22" fill="#2b3044" />
          <rect x="246" y="510" width="108" height="8" rx="4" fill="#2b3044" />
          <circle cx="252" cy="524" r="6" fill="#2b3044" />
          <circle cx="300" cy="524" r="6" fill="#2b3044" />
          <circle cx="348" cy="524" r="6" fill="#2b3044" />
          <rect x="236" y="368" width="128" height="124" rx="26" fill="#1b1f2e" stroke="#2f3550" strokeWidth="2" />
          <rect x="250" y="382" width="100" height="96" rx="18" fill="#232839" />
          <path d="M262 398 L338 398" stroke="#2f3550" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>

      {/* Floating status chips */}
      <SpeechBubble className="left-[2%] top-[39%] sm:left-[6%]" delay={0.9}>
        Hi, I&apos;m {firstName}!
      </SpeechBubble>
      <Chip className="right-0 top-[52%] hidden sm:block sm:-right-4" delay={1.1}>
        <FiCode className="text-accent" /> PayrollService.java
      </Chip>
      <Chip className="bottom-[4%] left-[4%]" delay={1.3}>
        <FiCheck className="text-success" /> POST /api/payroll → 200 OK
      </Chip>
    </motion.div>
  );
};

export default HeroIllustration;
