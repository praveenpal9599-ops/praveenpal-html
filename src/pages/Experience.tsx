import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, HeroSection, SectionHeading, CTASection } from '../components/Primitives';
import { CareerJourney, EducationPath, ExperienceStory, StatsBand } from '../components/Portfolio';

export default function Experience() {
  const { hash } = useLocation();
  // Deep links such as /experience#bizhawkz scroll to the role after the page renders.
  useEffect(() => { if (!hash) return; const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 350); return () => window.clearTimeout(t); }, [hash]);
  return <>
    <HeroSection eyebrow="Experience" title={<>Eight years of designing,<br />leading and shipping.</>} description="From hand-coded websites to design systems and AI-assisted product teams. Here is the path, role by role." secondary={{ to: '/work', label: 'See the work' }} />
    <section className="section pf-journey-section"><Container><CareerJourney /></Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Role by role" title={<>What I did,<br />and what it changed.</>} description="Scroll through each role: responsibilities, measurable outcomes, the projects I owned and the tools I used." />
      <ExperienceStory />
    </Container></section>
    <section className="section section-border"><Container><StatsBand /></Container></section>
    <section className="section section-border"><Container>
      <SectionHeading eyebrow="Education" title="Grounded in computer applications." description="A technical foundation that still shapes how I work with engineers every day." />
      <EducationPath />
    </Container></section>
    <CTASection title="Looking for a design lead?" />
  </>;
}
