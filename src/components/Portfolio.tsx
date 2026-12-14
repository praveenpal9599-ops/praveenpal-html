import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Briefcase, CheckCircle2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { projects } from '../data/site';
import { careerStartYear, duration, experience, featuredWork, formatMonth, months, process, skillGroups, stats, toolUses, education, type Experience } from '../data/profile';
import { publicAsset } from '../lib/runtime';
import { Reveal, SectionHeading } from './Primitives';
import { CaseStudyCard } from './ContentCards';
import { ToolIcon, toolColor } from './ToolIcon';

/* ---------------- Stats ---------------- */
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0; const start = performance.now(); const dur = 1400;
    const tick = (t: number) => { const p = Math.min(1, (t - start) / dur); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    setN(0); raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}
export function StatsBand() {
  return <div className="pf-stats">{stats.map(s => <Reveal key={s.label} className="pf-stat"><strong><CountUp to={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></Reveal>)}</div>;
}

/* ---------------- Career journey (staircase + proportional timeline) ---------------- */
export function CareerJourney() {
  const ordered = [...experience].reverse(); // oldest first, climbs left to right
  const [active, setActive] = useState(ordered[ordered.length - 1].id);
  const total = ordered.reduce((sum, e) => sum + months(e), 0);
  const nowYear = new Date().getFullYear();
  const years = Array.from({ length: nowYear - careerStartYear + 1 }, (_, i) => careerStartYear + i);
  return <div className="pf-journey">
    <div className="pf-stairs" role="list">
      <svg className="pf-stairs-path" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 96 C 60 96, 70 64, 100 64 S 160 32, 200 32 S 260 4, 300 4" />
      </svg>
      {ordered.map((e, i) => {
        const current = !e.end;
        return <motion.div role="listitem" key={e.id} className={`pf-step step-${i}${active === e.id ? ' is-active' : ''}${current ? ' is-current' : ''}`} style={{ ['--step-accent' as string]: e.accent }}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          onPointerEnter={() => setActive(e.id)} onFocus={() => setActive(e.id)}>
          <Link to={`/experience#${e.id}`} className="pf-step-card">
            <div className="pf-step-top"><span className="pf-level">{e.level}</span>{current ? <span className="pf-now"><span className="status-dot" />Now</span> : <span className="pf-step-num">0{i + 1}</span>}</div>
            <p className="pf-step-years">{formatMonth(e.start).split(' ')[1]}<span>→</span>{e.end ? formatMonth(e.end).split(' ')[1] : 'Now'}</p>
            <h3>{e.role}</h3>
            <p className="pf-step-company">{e.company}</p>
            <p className="pf-step-meta"><MapPin size={14} aria-hidden="true" />{e.location} · {duration(e)}</p>
            <div className="pf-chips">{e.projects.slice(0, 4).map(p => <span key={p}>{p}</span>)}{e.projects.length > 4 && <span className="is-more">+{e.projects.length - 4}</span>}</div>
            <span className="pf-step-link">View role<ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>
          <div className="pf-step-riser" aria-hidden="true" />
        </motion.div>;
      })}
    </div>
    <div className="pf-timeline" aria-label="Career timeline">
      <div className="pf-timeline-bar">{ordered.map(e => <button key={e.id} type="button" className={active === e.id ? 'is-active' : ''} style={{ flexGrow: months(e), ['--step-accent' as string]: e.accent }} onPointerEnter={() => setActive(e.id)} onFocus={() => setActive(e.id)} onClick={() => setActive(e.id)} aria-label={`${e.role} at ${e.company}, ${duration(e)}`}><span>{e.role}</span></button>)}</div>
      <div className="pf-timeline-years" aria-hidden="true">{years.map(y => <span key={y}>{y === nowYear ? 'Now' : `’${String(y).slice(2)}`}</span>)}</div>
      <p className="pf-timeline-caption">{Math.floor(total / 12)}+ years · 3 companies · steady growth from web designer to design lead</p>
    </div>
  </div>;
}

/* ---------------- Detailed experience (Experience page) ---------------- */
function RoleSection({ e, index }: { e: Experience; index: number }) {
  return <section id={e.id} className={`pf-role${!e.end ? ' is-current' : ''}`} style={{ ['--step-accent' as string]: e.accent }}>
    <div className="pf-role-node" aria-hidden="true"><span /></div>
    <Reveal className="pf-role-aside">
      <p className="pf-role-index">0{experience.length - index}</p>
      <p className="pf-role-period">{formatMonth(e.start)} — {formatMonth(e.end)}</p>
      <p className="pf-role-duration">{duration(e)}</p>
      <span className="pf-level">{e.level} level</span>
    </Reveal>
    <Reveal className="pf-role-card">
      <header>
        <div><h2>{e.role}</h2><p className="pf-role-company"><Briefcase size={16} aria-hidden="true" />{e.company}<span>·</span><MapPin size={16} aria-hidden="true" />{e.location}</p></div>
        {!e.end && <span className="pf-now"><span className="status-dot" />Current role</span>}
      </header>
      <p className="pf-role-about">{e.about}</p>
      <ul className="pf-role-highlights">{e.highlights.map(h => <li key={h}><CheckCircle2 size={18} aria-hidden="true" />{h}</li>)}</ul>
      <div className="pf-role-groups">
        <div><p className="eyebrow">Key projects</p><div className="pf-chips">{e.projects.map(p => <span key={p}>{p}</span>)}</div></div>
        <div><p className="eyebrow">{!e.end ? 'AI tools & plugins' : 'Tools'}</p><div className="pf-chips is-soft">{e.tools.map(p => <span key={p}>{p}</span>)}</div></div>
      </div>
    </Reveal>
  </section>;
}
export function ExperienceStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <div className="pf-story" ref={ref}>
    <div className="pf-story-rail" aria-hidden="true"><motion.span style={{ scaleY }} /></div>
    {experience.map((e, i) => <RoleSection key={e.id} e={e} index={i} />)}
  </div>;
}

/* ---------------- Work showcase (bento) ---------------- */
export function WorkShowcase() {
  const items = featuredWork.map(slug => projects.find(p => p.slug === slug)).filter(Boolean) as typeof projects;
  return <div className="pf-bento">{items.map((p, i) => <Reveal key={p.slug} className={`pf-bento-item item-${i}`}>
    <Link to={`/work/${p.slug}`} className="pf-work-card">
      <div className="pf-work-media">{p.image && <img src={publicAsset(i === 0 ? p.image.replace('cover-card', 'cover-wide') : p.image)} alt={`${p.name} project`} loading="lazy" />}</div>
      <div className="pf-work-copy">
        <span className="pf-work-cat">{p.category}</span>
        <h3>{p.name}</h3>
        <p>{p.title}</p>
      </div>
      <span className="pf-work-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
    </Link>
  </Reveal>)}</div>;
}

/* ---------------- Skills ---------------- */
export function SkillsBoard() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const group = skillGroups[tab];
  const all = skillGroups.flatMap(g => g.items);
  const rows = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];
  return <div className="pf-toolkit">
    <div className="pf-tk-main">
      <div className="pf-tk-tabs" role="tablist" aria-label="Toolkit categories">
        {skillGroups.map((g, i) => <button key={g.title} role="tab" type="button" id={`tk-tab-${i}`} aria-selected={tab === i} aria-controls="tk-panel" className={tab === i ? 'is-active' : ''} onClick={() => setTab(i)}
          onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % skillGroups.length; setTab(n); document.getElementById(`tk-tab-${n}`)?.focus(); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i + skillGroups.length - 1) % skillGroups.length; setTab(n); document.getElementById(`tk-tab-${n}`)?.focus(); } }}>
          {tab === i && <motion.span className="pf-tk-tab-bg" layoutId="tk-tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <span className="pf-tk-tab-top"><span className="pf-tk-tab-num">0{i + 1}</span><span className="pf-tk-tab-count">{g.items.length} tools</span></span>
          <strong>{i === 1 && <Sparkles size={16} aria-hidden="true" />}{g.title}</strong>
          <span className="pf-tk-tab-blurb">{g.blurb}</span>
          <span className="pf-tk-tab-icons" aria-hidden="true">{g.items.slice(0, 5).map(t => <ToolIcon key={t} name={t} size={12} className="pf-tk-mini" />)}</span>
        </button>)}
      </div>
      <div className={`pf-tk-panel${tab === 1 ? ' is-ai' : ''}`} id="tk-panel" role="tabpanel" aria-labelledby={`tk-tab-${tab}`}>
        <div className="pf-tk-panel-glow" aria-hidden="true" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={group.title} className="pf-tk-grid"
            initial="hidden" animate="show" exit="exit"
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.045 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }}>
            {group.items.map(t => <motion.li key={t} className="pf-tk-tile" style={{ ['--tool' as string]: toolColor(t) }}
              variants={{ hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}>
              <ToolIcon name={t} size={26} className="pf-tk-ico" />
              <div><strong>{t}</strong><span>{toolUses[t]}</span></div>
            </motion.li>)}
          </motion.ul>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={group.title} className="pf-tk-stat" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.4 } }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
            <strong>{group.stat.value}</strong><span>{group.stat.label}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
    <div className="pf-tk-marquee" aria-hidden="true">
      {rows.map((row, r) => <div key={r} className={`pf-tk-row${r ? ' is-reverse' : ''}`}><div className="pf-tk-track">{[...row, ...row].map((t, i) => <span key={i} className="pf-tk-pill"><ToolIcon name={t} size={14} />{t}</span>)}</div></div>)}
    </div>
  </div>;
}

export function ProcessStrip() {
  return <ol className="pf-process">{process.map(p => <li key={p.step}><Reveal><span className="pf-process-step">{p.step}</span><h3>{p.title}</h3><p>{p.text}</p></Reveal></li>)}</ol>;
}

/* ---------------- Work carousel (horizontal, scrollable) ---------------- */
export function WorkCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const ordered = [...featuredWork.map(slug => projects.find(p => p.slug === slug)!).filter(Boolean), ...projects.filter(p => !featuredWork.includes(p.slug))];
  useEffect(() => {
    const el = track.current; if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update(); el.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const move = (dir: number) => { const el = track.current; const card = el?.querySelector<HTMLElement>('.case-card'); if (!el || !card) return; const gap = parseFloat(getComputedStyle(el).columnGap) || 0; el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); };
  return <>
    <SectionHeading eyebrow="Selected work" title={<>Thoughtful products.<br />Exceptional experiences.</>} description="Apps, portals and websites I’ve designed across loyalty, e-commerce, education, healthcare and travel — each one researched, systemised and built hand in hand with developers." link={{ to: '/work', label: 'Explore all work' }} />
    <div className="work-track pf-work-track" ref={track} tabIndex={0} role="region" aria-label="Projects; scroll horizontally to explore">{ordered.map(p => <CaseStudyCard key={p.slug} project={p} compact />)}</div>
    <div className="carousel-controls"><span className="eyebrow">Explore / {String(ordered.length).padStart(2, '0')} Projects</span><div><button className="icon-button" aria-label="Previous project" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={20} /></button><button className="icon-button" aria-label="Next project" disabled={edges.end} onClick={() => move(1)}><ArrowRight size={20} /></button></div></div>
  </>;
}

/* ---------------- Education path (zig-zag timeline that draws itself) ---------------- */
export function EducationPath() {
  const reduce = useReducedMotion();
  const steps = [...education].reverse(); // oldest first
  const icons = [BookOpen, GraduationCap];
  return <div className="pf-edu-path">
    <svg className="pf-edu-line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
      <path className="pf-edu-line-base" d="M0 10 H1000" />
      <motion.path className="pf-edu-line-fill" d="M0 10 H1000" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }} />
    </svg>
    <ol>
      {steps.map((e, i) => {
        const Icon = icons[i];
        return <motion.li key={e.degree} className="pf-edu-step"
          initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.25 + i * 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <article className="pf-edu-card2">
            <span className="pf-edu-watermark" aria-hidden="true">{e.degree}</span>
            <div className="pf-edu-head"><span className="pf-edu-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span><span className="pf-edu-level">{e.level}</span></div>
            <h3>{e.degree}</h3>
            <p className="pf-edu-name">{e.name}</p>
            <p className="pf-edu-text">{e.text}</p>
            <p className="pf-edu-school"><MapPin size={14} aria-hidden="true" />{e.school}</p>
          </article>
          <span className="pf-edu-node" aria-hidden="true"><span /></span>
          <span className="pf-edu-year">{e.period}</span>
        </motion.li>;
      })}
      <motion.li className="pf-edu-step is-now"
        initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.25 + steps.length * 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <article className="pf-edu-card2">
          <div className="pf-edu-head"><span className="pf-edu-icon"><Sparkles size={22} strokeWidth={1.7} aria-hidden="true" /></span><span className="pf-edu-level">Ongoing</span></div>
          <h3>Still learning</h3>
          <p className="pf-edu-text">From hand-coded websites to AI-driven design workflows, every project is a new course.</p>
          <div className="pf-edu-tools">{['Figma AI', 'Claude', 'Google Stitch', 'ChatGPT', 'Framer'].map(t => <ToolIcon key={t} name={t} size={13} className="pf-tk-mini" />)}</div>
        </article>
        <span className="pf-edu-node" aria-hidden="true"><span /></span>
        <span className="pf-edu-year">2018 → Now</span>
      </motion.li>
    </ol>
  </div>;
}
