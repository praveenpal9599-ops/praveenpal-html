import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Container, HeroSection, FAQ } from '../components/Primitives';
import { profile } from '../data/profile';

/** The form opens the visitor's email app with the message filled in, so the static site needs no backend. */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Full-time role', message: '' });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm(f => ({ ...f, [k]: e.target.value }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${form.topic} — from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const channels = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: Globe, label: 'Website', value: profile.website, href: `https://${profile.website}` },
    { icon: MapPin, label: 'Based in', value: profile.location },
  ];
  return <>
    <HeroSection eyebrow="Contact" title={<>Let’s build something<br />people love to use.</>} description="Hiring for a senior or lead design role, or need help with a product? Send a note and I’ll get back to you." />
    <section className="section"><Container>
      <div className="pf-contact">
        <div className="pf-contact-channels">
          <p className="eyebrow"><span className="status-dot" />{profile.available}</p>
          {channels.map(c => {
            const inner = <><span className="pf-contact-icon"><c.icon size={20} aria-hidden="true" /></span><span><small>{c.label}</small><strong>{c.value}</strong></span>{c.href && <ArrowUpRight size={18} aria-hidden="true" />}</>;
            return c.href ? <a key={c.label} className="pf-contact-item" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{inner}</a> : <div key={c.label} className="pf-contact-item">{inner}</div>;
          })}
        </div>
        <form className="pf-form" onSubmit={submit}>
          <h2>Send a message</h2>
          <div className="pf-form-row">
            <label>Your name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
          </div>
          <label>What’s it about?<select value={form.topic} onChange={set('topic')}>{['Full-time role', 'Freelance project', 'Design consultation', 'Just saying hello'].map(t => <option key={t}>{t}</option>)}</select></label>
          <label>Message<textarea required rows={6} value={form.message} onChange={set('message')} placeholder="Tell me about the product, the team or the role." /></label>
          <button className="button" type="submit">Send message<ArrowUpRight size={16} aria-hidden="true" /></button>
          <p className="pf-form-note">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </Container></section>
    <section className="section section-border"><Container><div className="split-editorial"><div><p className="eyebrow">Good to know</p><h2>A few quick<br />answers.</h2></div><FAQ items={[
      { question: 'Are you open to new roles?', answer: 'Yes. I’m interested in senior and lead UI/UX roles where design has a real seat at the product table, on-site in Delhi NCR or remote.' },
      { question: 'Do you take freelance projects?', answer: 'Selectively. I can help with product design, design systems, UX audits and AI-assisted prototyping.' },
      { question: 'Can you work directly with developers?', answer: 'Yes. I work in React JS, HTML, CSS and JavaScript, so handoff is detailed and I can pair with engineers during the build.' },
    ]} /></div></Container></section>
  </>;
}
