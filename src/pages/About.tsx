import { Mail, MapPin, Phone } from 'lucide-react';
import { Container, HeroSection, SectionHeading, CTASection, Reveal, TextLink } from '../components/Primitives';
import { ProcessStrip, SkillsBoard } from '../components/Portfolio';
import { competencies, profile, strengths } from '../data/profile';
import { publicAsset } from '../lib/runtime';

export default function About() {
  return <>
    <HeroSection eyebrow="About" title={<>Designer, strategist,<br />mentor.</>} description={profile.summary} />
    <section className="section"><Container>
      <div className="pf-about">
        <Reveal className="pf-about-photo">
          <div className="pf-about-frame"><img src={publicAsset(profile.photo)} alt={profile.name} loading="lazy" /></div>
          <div className="pf-about-card">
            <strong>{profile.fullName}</strong>
            <span>{profile.headline}</span>
            <ul>
              <li><MapPin size={16} aria-hidden="true" />{profile.location}</li>
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><Phone size={16} aria-hidden="true" /><a href={profile.phoneHref}>{profile.phone}</a></li>
            </ul>
          </div>
        </Reveal>
        <Reveal className="pf-about-copy">
          <p className="eyebrow">My story</p>
          <h2>Good design starts with the people who use it.</h2>
          {profile.summaryLong.map(t => <p key={t}>{t}</p>)}
          <p>I started out designing and hand-coding websites, moved into product UI/UX, and now lead design for web, mobile and TV/living room products. That front-end background means my designs are built to be built.</p>
          <TextLink to="/experience">Explore my experience</TextLink>
        </Reveal>
      </div>
    </Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Core competencies" title="What I bring to a team." />
      <Reveal><div className="pf-competencies">{competencies.map((c, i) => <span key={c}><em>{String(i + 1).padStart(2, '0')}</em>{c}</span>)}</div></Reveal>
    </Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Toolkit" title="Tools I use every day." />
      <SkillsBoard />
    </Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Process" title="How a project moves." />
      <ProcessStrip />
    </Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Strengths" title="How I work with people." />
      <div className="pf-strengths">{strengths.map(s => <Reveal key={s}><span>{s}</span></Reveal>)}</div>
    </Container></section>
    <CTASection />
  </>;
}
