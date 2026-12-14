import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { navigation } from '../data/site';
import { profile } from '../data/profile';
import { Container } from './Primitives';
import { useRole } from '../data/roles';

export default function Footer() {
  const role = useRole();
  return <footer className="site-footer"><Container>
    <div className="footer-grid pf-footer-grid">
      <div className="footer-brand">
        <p className="pf-footer-name">{profile.name}<span className="accent">.</span></p>
        <p>{role.title} · {profile.location}</p>
        <p>Designing products people love to use.</p>
      </div>
      <div><h2 className="eyebrow">Explore</h2>{navigation.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}<Link to="/contact">Contact</Link></div>
      <div><h2 className="eyebrow">Get in touch</h2><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.phoneHref}>{profile.phone}</a><p className="footer-note">Open to senior &amp; lead<br />design roles.</p></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p><div /><button className="icon-button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ArrowUp size={17} /></button></div>
  </Container><div className="footbottom_cta-bg"></div></footer>;
}
