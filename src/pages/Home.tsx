import { ArrowDown, ArrowRight, Award, Download, FolderKanban, Sparkles, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { scrollToId, publicAsset } from '../lib/runtime';
import { Container, Reveal, SectionHeading, CTASection } from '../components/Primitives';
import { CareerJourney, EducationPath, SkillsBoard, WorkCarousel } from '../components/Portfolio';
import { profile } from '../data/profile';
import { useRole } from '../data/roles';

const heroStats = [
  { icon: Award, value: '8+', label: 'Years experience' },
  { icon: FolderKanban, value: '200+', label: 'Projects delivered' },
  { icon: Users, value: '400+', label: 'Research participants' },
];
const systemRows = ['UI / UX', 'Wireframe', 'Prototype', 'Handoff'];

/** Glass UI panels beside the portrait: static, enter once, no looping motion. */
function HeroVisual({ role }: { role: { title: string } }) {
  const reduce = useReducedMotion();
  const enter = (delay: number, x = 24) => reduce ? {} : { initial: { opacity: 0, x }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const } };
  return <div className="pfh-visual">
    <div className="pfh-arc" aria-hidden="true" />
    <motion.img className="pfh-photo" src={publicAsset(profile.photo)} alt={`${profile.name}, ${role.title}`} width={679} height={1024} fetchPriority="high" style={{ x: '-50%' }}
      {...(reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } })} />
    <motion.div className="pfh-panel pfh-insight" aria-hidden="true" {...enter(0.35)}>
      <div className="pfh-panel-head"><span><Sparkles size={13} />Research insight</span><i>•••</i></div>
      <p className="pfh-big">+42%</p>
      <p className="pfh-sub">User engagement after redesign</p>
      <svg viewBox="0 0 200 54" className="pfh-spark"><defs><linearGradient id="pfhg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7c5cff" stopOpacity=".28" /><stop offset="1" stopColor="#7c5cff" stopOpacity="0" /></linearGradient></defs><path d="M0 46 L22 40 L44 43 L66 30 L88 34 L110 22 L132 26 L154 14 L176 16 L200 4 L200 54 L0 54Z" fill="url(#pfhg)" /><path d="M0 46 L22 40 L44 43 L66 30 L88 34 L110 22 L132 26 L154 14 L176 16 L200 4" fill="none" stroke="#7c5cff" strokeWidth="2" strokeLinejoin="round" /></svg>
    </motion.div>
    <motion.div className="pfh-panel pfh-system" aria-hidden="true" {...enter(0.5)}>
      <div className="pfh-panel-head"><span>Design system</span><i>80+</i></div>
      <div className="pfh-system-body">
        <div className="pfh-target"><span /><span /><span /></div>
        <ul>{systemRows.map(r => <li key={r}>{r}<b /></li>)}</ul>
      </div>
    </motion.div>
    <motion.div className="pfh-chip" aria-hidden="true" {...enter(0.65, -24)}><span className="pfh-chip-dot" />WCAG 2.1 AA</motion.div>
  </div>;
}

export default function Home() {
  const role = useRole();
  return <>
    <section className="pfh"><Container>
      <div className="pfh-grid">
        <Reveal className="pfh-copy">
          <p className="pfh-hello"><span className="status-dot" />Hello, I’m</p>
          <h1 className="pfh-name">{profile.name}</h1>
          <p className="pfh-role">{role.heroPre}<br /><span className="pf-gradient-text">{role.heroAccent}</span> {role.heroPost}</p>
          <p className="pfh-desc">{role.intro}</p>
          <div className="pfh-actions">
            <Link to="/work" className="pfh-btn is-primary">View my work<ArrowRight size={16} aria-hidden="true" /></Link>
            <a href={publicAsset(role.cv)} className="pfh-btn" download={role.cv.split('/').pop()}>Download CV<Download size={16} aria-hidden="true" /></a>
          </div>
          <ul className="pfh-stats">{heroStats.map(s => <li key={s.label}><s.icon size={20} strokeWidth={1.6} aria-hidden="true" /><div><strong>{s.value}</strong><span>{s.label}</span></div></li>)}</ul>
        </Reveal>
        <HeroVisual role={role} />
      </div>
      <a href="#selected-work" className="pfh-scroll" onClick={e => scrollToId(e, 'selected-work')}>Scroll to explore<ArrowDown size={15} /></a>
    </Container></section>

    <section id="selected-work" className="section"><Container><WorkCarousel /></Container></section>

    <section className="section pf-journey-section"><Container>
      <SectionHeading eyebrow="Experience" title={<>From web designer<br />to design lead.</>} description="Eight years, three companies and 200+ projects. Hover a step to trace the path; open one for the full story." link={{ to: '/experience', label: 'Full experience' }} />
      <CareerJourney />
    </Container></section>

    <section className="section section-border pf-edu-section"><Container>
      <SectionHeading eyebrow="Education" title={<>Where the foundation<br />was built.</>} description="A degree path in computer applications gave me an engineer’s view of the products I design — and the habit of always learning the next thing." />
      <EducationPath />
    </Container></section>

    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Toolkit" title={<>Design craft, AI speed,<br />front-end fluency.</>} description="I prototype faster with AI tools, and I speak the developer’s language with hands-on React, HTML, CSS and JavaScript." link={{ to: '/about', label: 'More about me' }} />
      <SkillsBoard />
    </Container></section>

    <CTASection title="Have a product that needs great design?" description={`I’m open to senior and lead ${role.short} roles and selected freelance projects. Tell me what you’re building.`} />
  </>;
}
