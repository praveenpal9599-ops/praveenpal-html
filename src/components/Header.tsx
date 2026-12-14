import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../data/site';
import { normalizePath } from '../lib/runtime';
import { Button } from './Primitives';
import { useRole } from '../data/roles';

export function Brand({ footer = false }: { footer?: boolean }) {
  const role = useRole();
  return <Link to={role.path} aria-label="Praveen Pal, home" className={`brand pf-brand ${footer ? 'brand-footer' : ''}`}>
    <span className="pf-monogram" aria-hidden="true">PP</span>
    <span className="pf-wordmark">Praveen Pal<small>{role.title}</small></span>
  </Link>;
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false), [scrolled, setScrolled] = useState(false);
  const pathname = normalizePath(useLocation().pathname);
  const mobile = useRef<HTMLDivElement>(null), trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMobileOpen(false); }, [pathname]);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  useEffect(() => {
    if (!mobileOpen) return; const oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; mobile.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMobileOpen(false); trigger.current?.focus(); } if (e.key === 'Tab') { const items = [...(mobile.current?.querySelectorAll<HTMLElement>('a,button') ?? [])].filter(el => el.getClientRects().length > 0); const first = items[0], last = items[items.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); } } };
    document.addEventListener('keydown', onKey); return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', onKey); };
  }, [mobileOpen]);
  return <><header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><div className="header-inner"><Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>)}</nav>
    <div className="header-cta"><Button to="/contact">Hire me</Button></div>
    <button ref={trigger} className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen}><Menu size={27} /></button></div>
  </header>{mobileOpen && <div ref={mobile} className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu"><div className="mobile-menu-top"><Brand /><button className="icon-button" onClick={() => { setMobileOpen(false); trigger.current?.focus(); }} aria-label="Close menu"><X size={27} /></button></div><nav aria-label="Mobile navigation">{navigation.map(n => <NavLink to={n.to} key={n.to} end={n.to === '/'}>{n.label}<ArrowUpRight /></NavLink>)}<NavLink to="/contact">Contact<ArrowUpRight /></NavLink></nav><Button to="/contact">Hire me</Button><p className="eyebrow">Product Designer · Gurugram</p></div>}</>;
}
