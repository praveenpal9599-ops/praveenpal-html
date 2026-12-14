import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

/*
 * Exploded isometric stack for the Approach page.
 * Original drawing: six plates, Bizhawkz on top, the foundation split into three tiles.
 * Plates start compressed and spread apart on load, then breathe slightly with scroll.
 */

const CX = 240;          // centre x of every plate
const W = 200;           // half width of a plate
const H = 100;           // half height (2:1 isometric)
const T = 12;            // plate thickness
const GAP = 82;          // vertical distance between plate centres
const TOP_Y = 128;       // centre y of the top plate

const layers = ['brand', 'Improve', 'Build', 'Focus', 'Context', 'System', 'base'] as const;

const sideLabels = {
  left: [
    { text: 'Business context', top: '16%' },
    { text: 'Existing systems', top: '38%' },
    { text: 'Team workflows', top: '82%' },
  ],
  right: [
    { text: 'Decisions', top: '27%' },
    { text: 'Automation', top: '48%' },
    { text: 'Outcomes', top: '69%' },
  ],
};

const pts = (p: [number, number][]) => p.map(([x, y]) => `${x},${y}`).join(' ');

/** Matrix that lays flat content onto the top face, reading along the front-right edge. */
const iso = (x: number, y: number, k = 0.86) => `matrix(${k} ${-0.5 * k} ${k} ${0.5 * k} ${x} ${y})`;

function Plate({ cy, index, kind, spread }: { cy: number; index: number; kind: (typeof layers)[number]; spread: MotionValue<number> }) {
  // distance from the bottom plate — used to collapse/expand the stack
  const fromBase = layers.length - 1 - index;
  const y = useTransform(spread, v => -fromBase * GAP * (1 - v) * 0.78);

  const top: [number, number][] = [[CX, cy - H], [CX + W, cy], [CX, cy + H], [CX - W, cy]];
  const left: [number, number][] = [[CX - W, cy], [CX, cy + H], [CX, cy + H + T], [CX - W, cy + T]];
  const right: [number, number][] = [[CX, cy + H], [CX + W, cy], [CX + W, cy + T], [CX, cy + H + T]];
  const s = 0.9;
  const inner: [number, number][] = [[CX, cy - H * s], [CX + W * s, cy], [CX, cy + H * s], [CX - W * s, cy]];
  const isBrand = kind === 'brand';
  const isBase = kind === 'base';

  return (
    <motion.g
      initial={{ opacity: 0, y: fromBase * GAP * 0.55 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.15 + 0.05 * fromBase, ease: [0.22, 1, 0.36, 1] }}
    >
    <motion.g className={`stack-plate${isBrand ? ' is-brand' : ''}`} style={{ y }}>
      <polygon points={pts(left)} fill="url(#bz-side-l)" />
      <polygon points={pts(right)} fill="url(#bz-side-r)" />
      <polygon className="plate-face" points={pts(top)} fill={isBrand ? 'url(#bz-face-brand)' : 'url(#bz-face)'} stroke={isBrand ? 'url(#bz-edge-brand)' : '#c9d7e0'} strokeWidth={isBrand ? 1.4 : 1} strokeLinejoin="round" />
      <polygon className="plate-dash" points={pts(inner)} fill="none" stroke={isBrand ? '#7cc9e6' : '#a9bbc7'} strokeWidth="0.9" strokeDasharray="3 4" />
      {/* tick on the front corner */}
      <line x1={CX} y1={cy + H * s - 9} x2={CX} y2={cy + H * s} stroke="#a9bbc7" strokeWidth="0.9" />

      {isBrand && (
        <g transform={iso(CX, cy, 0.95)}>
          <text className="stack-brand" x="0" y="0" textAnchor="middle" dominantBaseline="central">Bizhawkz</text>
        </g>
      )}

      {!isBrand && !isBase && (
        <g transform={iso(CX - 6, cy + H * 0.6)}>
          <text className="stack-label" x="0" y="0">{kind}</text>
        </g>
      )}

      {isBase && (
        <g stroke="#9fb2bf" strokeWidth="1" fill="none" strokeLinecap="round">
          {/* split the foundation into three tiles */}
          <line x1={CX - W / 2} y1={cy - H / 2} x2={CX} y2={cy} strokeDasharray="3 4" />
          <line x1={CX + W / 2} y1={cy - H / 2} x2={CX} y2={cy} strokeDasharray="3 4" />
          <line x1={CX} y1={cy} x2={CX} y2={cy + H} strokeDasharray="3 4" />
          {/* left tile: rising bars */}
          <g transform={iso(CX - 128, cy + 6, 0.9)} stroke="#6f8696" strokeWidth="1.6">
            <line x1="0" y1="0" x2="0" y2="-8" /><line x1="10" y1="0" x2="10" y2="-14" /><line x1="20" y1="0" x2="20" y2="-20" /><line x1="-4" y1="4" x2="28" y2="4" />
          </g>
          {/* right tile: converge */}
          <g transform={iso(CX + 92, cy - 2, 0.9)} stroke="#6f8696" strokeWidth="1.6">
            <path d="M0 0h12m-4-4 4 4-4 4" /><circle cx="19" cy="0" r="4" /><path d="M38 0H26m4-4-4 4 4 4" />
          </g>
          {/* front tile: connected nodes */}
          <g transform={iso(CX - 2, cy + 40, 0.9)} stroke="#6f8696" strokeWidth="1.6">
            <circle cx="0" cy="0" r="4.5" /><circle cx="32" cy="0" r="4.5" /><circle cx="0" cy="16" r="4.5" /><circle cx="32" cy="16" r="4.5" />
            <path d="M4.5 0h23M4.5 16h23M3 3l26 10" />
          </g>
        </g>
      )}
    </motion.g>
    </motion.g>
  );
}

export function ApproachStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // fully spread on arrival, gently closing as the stack scrolls away
  const spread = useTransform(scrollYProgress, [0, 0.3, 1], [1, 1, 0.72]);
  const baseY = TOP_Y + (layers.length - 1) * GAP;

  return (
    <div className="approach-stack" ref={ref}>
      <div className="approach-stack-figure">
        <motion.svg
          viewBox="0 0 480 760"
          role="img"
          aria-label="Bizhawkz approach: business context, existing systems and team workflows feed a stack of system, context, focus, build and improve, producing decisions, automation and outcomes."
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <defs>
            <linearGradient id="bz-face" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#eef4f8" />
            </linearGradient>
            <linearGradient id="bz-face-brand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#e3f5fc" />
            </linearGradient>
            <linearGradient id="bz-edge-brand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#00a9e6" />
              <stop offset="1" stopColor="#1d4f91" />
            </linearGradient>
            <linearGradient id="bz-side-l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#dbe6ed" />
              <stop offset="1" stopColor="#cfdce5" />
            </linearGradient>
            <linearGradient id="bz-side-r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c9d8e2" />
              <stop offset="1" stopColor="#bccdd9" />
            </linearGradient>
            <linearGradient id="bz-brand-text" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00a9e6" />
              <stop offset="1" stopColor="#1d4f91" />
            </linearGradient>
            <filter id="bz-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          {/* soft floor shadow */}
          <ellipse cx={CX} cy={baseY + H * 0.75} rx={W * 0.95} ry={H * 0.55} fill="#7d99ab" opacity="0.18" filter="url(#bz-soft)" />

          {/* draw bottom → top so upper plates overlap lower ones */}
          {[...layers].map((kind, i) => ({ kind, i })).reverse().map(({ kind, i }) => (
            <Plate key={kind} kind={kind} index={i} cy={TOP_Y + i * GAP} spread={spread} />
          ))}
        </motion.svg>

        <div className="approach-stack-labels" aria-hidden="true">
          {(['left', 'right'] as const).map(side => sideLabels[side].map((l, i) => (
            <motion.span
              key={l.text}
              className={`stack-side-label is-${side}`}
              style={{ top: l.top }}
              initial={{ opacity: 0, x: side === 'left' ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.12 }}
            >
              <i />{l.text}
            </motion.span>
          )))}
        </div>
      </div>
    </div>
  );
}
