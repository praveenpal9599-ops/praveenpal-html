import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowUpRight, BarChart3, BrainCircuit, Building2, Check, ChevronDown, CloudCog, FileCheck2,
  FlaskConical, KeyRound, Layers3, Rocket, ShieldCheck, Smartphone, Users, Workflow,
} from 'lucide-react';
import { FaAws, FaSlack } from 'react-icons/fa6';
import { BsMicrosoftTeams } from 'react-icons/bs';
import { SiConfluence, SiDocker, SiFigma, SiGithub, SiGitlab, SiGooglecloud, SiJira, SiKubernetes } from 'react-icons/si';
import { VscAzure, VscAzureDevops } from 'react-icons/vsc';
import { Button, Container, Reveal, SectionHeading, TextLink } from '../components/Primitives';
import { CaseStudyCard } from '../components/ContentCards';
import { projects } from '../data/site';
import { publicAsset, scrollToId } from '../lib/runtime';

/* UK & Europe landing page: /software-development-company-uk-europe
   Content to confirm before launch is marked "CONFIRM" in the comments. */

const img = (name: string) => publicAsset(`/images/uk-europe/${name}`);

/* ---------------------------------------------------------------------------
   Live working-hours widget (hero)
   --------------------------------------------------------------------------- */

/* CONFIRM: the Bizhawkz team's core working hours, in India Standard Time. */
const TEAM_HOURS: [number, number] = [10, 19];
const OFFICE_HOURS: [number, number] = [9, 17.5];
const AXIS: [number, number] = [6, 21]; // shown in London time
const zones = [
  { id: 'london', city: 'London', tz: 'Europe/London', hours: OFFICE_HOURS, fallback: 60 },
  { id: 'berlin', city: 'Berlin', tz: 'Europe/Berlin', hours: OFFICE_HOURS, fallback: 120 },
  { id: 'team', city: 'Our team', tz: 'Asia/Kolkata', hours: TEAM_HOURS, fallback: 330 },
] as const;

/** Minutes ahead of UTC for a time zone at a given moment (handles daylight saving). */
function offsetMinutes(tz: string, at: Date) {
  const local = new Date(at.toLocaleString('en-US', { timeZone: tz }));
  const utc = new Date(at.toLocaleString('en-US', { timeZone: 'UTC' }));
  return Math.round((local.getTime() - utc.getTime()) / 60000);
}
const fmtHours = (h: number) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };

function WorkingHours() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = window.setInterval(() => setNow(new Date()), 30000); return () => window.clearInterval(t); }, []);
  const offsets = zones.map(z => (now ? offsetMinutes(z.tz, now) : z.fallback));
  const london = offsets[0];
  // Each zone's working window converted to London time.
  const windows = zones.map((z, i) => [z.hours[0] - (offsets[i] - london) / 60, z.hours[1] - (offsets[i] - london) / 60] as [number, number]);
  const span = AXIS[1] - AXIS[0];
  const frac = (h: number) => Math.min(1, Math.max(0, (h - AXIS[0]) / span));
  const pct = (h: number) => `${frac(h) * 100}%`;
  /** Position on the time track, which starts after the city labels. */
  const onTrack = (h: number) => `calc(var(--label) + (100% - var(--label)) * ${frac(h)})`;
  const overlap: [number, number] = [Math.max(windows[0][0], windows[2][0]), Math.min(windows[0][1], windows[2][1])];
  const overlapHours = Math.max(0, overlap[1] - overlap[0]);
  const londonNow = now ? ((now.getUTCHours() * 60 + now.getUTCMinutes() + london) / 60 + 24) % 24 : null;
  const clock = (i: number) => now ? new Intl.DateTimeFormat('en-GB', { timeZone: zones[i].tz, hour: '2-digit', minute: '2-digit' }).format(now) : '--:--';
  const ticks = [6, 9, 12, 15, 18, 21];
  return <div className="uk-hours" aria-label={`Working hours overlap: ${fmtHours(overlapHours)} shared with London each working day`}>
    <div className="uk-hours-head">
      <div><strong>Your day, our day</strong><span>Working hours, shown in London time</span></div>
      <span className="uk-hours-badge">{fmtHours(overlapHours)} shared</span>
    </div>
    <div className="uk-hours-chart">
      <div className="uk-hours-overlap" style={{ left: onTrack(overlap[0]), width: `calc((100% - var(--label)) * ${frac(overlap[1]) - frac(overlap[0])})` }} aria-hidden="true" />
      {londonNow !== null && londonNow >= AXIS[0] && londonNow <= AXIS[1] && <div className="uk-hours-now" style={{ left: onTrack(londonNow) }} aria-hidden="true"><span>Now</span></div>}
      {zones.map((z, i) => <div key={z.id} className={`uk-hours-row is-${z.id}`}>
        <div className="uk-hours-label"><span>{z.city}</span><time>{clock(i)}</time></div>
        <div className="uk-hours-track"><span className="uk-hours-bar" style={{ left: pct(windows[i][0]), width: `calc(${pct(windows[i][1])} - ${pct(windows[i][0])})` }} /></div>
      </div>)}
      <div className="uk-hours-axis" aria-hidden="true"><span /> <div>{ticks.map(t => <i key={t} style={{ left: pct(t) }}>{String(t).padStart(2, '0')}:00</i>)}</div></div>
    </div>
  </div>;
}

/* ---------------------------------------------------------------------------
   Content
   --------------------------------------------------------------------------- */

const tools = [
  { Icon: FaSlack, name: 'Slack' }, { Icon: BsMicrosoftTeams, name: 'Microsoft Teams' }, { Icon: SiJira, name: 'Jira' },
  { Icon: SiConfluence, name: 'Confluence' }, { Icon: VscAzureDevops, name: 'Azure DevOps' }, { Icon: SiGithub, name: 'GitHub' },
  { Icon: SiGitlab, name: 'GitLab' }, { Icon: SiFigma, name: 'Figma' }, { Icon: FaAws, name: 'AWS' }, { Icon: VscAzure, name: 'Azure' },
  { Icon: SiGooglecloud, name: 'Google Cloud' }, { Icon: SiDocker, name: 'Docker' }, { Icon: SiKubernetes, name: 'Kubernetes' },
];

const audiences = [
  { icon: Rocket, title: 'Start-ups and scale-ups', text: 'Founders and product leaders who need a senior team to turn a validated idea into a product customers rely on.' },
  { icon: Building2, title: 'Established SMEs', text: 'Operations-heavy businesses that have outgrown spreadsheets and off-the-shelf tools.' },
  { icon: Users, title: 'Teams with in-house developers', text: 'CTOs and engineering managers who need more capacity or specialist skills without the delay of hiring.' },
  { icon: Layers3, title: 'Agencies and consultancies', text: 'Digital and consulting firms that need a dependable engineering partner behind their own client work.' },
];

const problems = [
  { icon: Workflow, problem: 'Your operation has outgrown off-the-shelf tools.', service: 'custom-software-development', label: 'Custom software' },
  { icon: FlaskConical, problem: 'A prototype or MVP needs a path to production.', service: 'product-design', label: 'Product design and engineering' },
  { icon: BrainCircuit, problem: 'AI pilots never make it into daily work.', service: 'ai-machine-learning', label: 'AI and machine learning' },
  { icon: Smartphone, problem: 'Customers and field teams need a dependable mobile app.', service: 'mobile-app-development', label: 'Mobile apps' },
  { icon: BarChart3, problem: 'Reports disagree and decisions wait on spreadsheets.', service: 'data-analytics', label: 'Data and analytics' },
  { icon: CloudCog, problem: 'Releases are slow and infrastructure costs are unclear.', service: 'cloud-development', label: 'Cloud and DevOps' },
];

/** Who leads each area in each model: 0 = you, 1 = shared, 2 = Bizhawkz. */
type Lead = 0 | 1 | 2;
const leadAreas = ['Product vision and priorities', 'Day-to-day direction', 'Delivery and deadlines', 'Hiring and quality of the team'];
const leadLabels = ['You lead', 'Shared', 'We lead'];
const models: { id: string; name: string; tagline: string; bestFor: string; points: string[]; billing: string; leads: Lead[] }[] = [
  {
    id: 'dedicated', name: 'Dedicated product team', tagline: 'We design, build and run it for you.',
    bestFor: 'New products and platforms, or businesses without an in-house engineering team.',
    points: ['A complete cross-functional team: delivery lead, designers, engineers and QA', 'We own delivery against an agreed roadmap and budget', 'Fortnightly demos and a monthly steering review with you'],
    billing: 'Monthly, per team', leads: [0, 2, 2, 2],
  },
  {
    id: 'extension', name: 'Team extension', tagline: 'Our engineers join your team.',
    bestFor: 'In-house teams that need more capacity or specific skills such as AI, mobile or cloud.',
    points: ['Engineers work inside your tools, rituals and code review process', 'Scale up or down as your roadmap changes', 'Knowledge stays in your repositories and documentation'],
    billing: 'Monthly, per engineer', leads: [0, 0, 1, 2],
  },
  {
    id: 'fixed', name: 'Fixed-scope project', tagline: 'A defined outcome at an agreed price.',
    bestFor: 'Well-understood work such as an MVP, an integration or a modernisation phase.',
    points: ['A short paid discovery sets scope, risks and acceptance criteria', 'Milestone-based plan and payments', 'Change requests are estimated and approved before work starts'],
    billing: 'By milestone', leads: [1, 2, 2, 2],
  },
];

const steps = [
  { title: 'Free consultation', text: 'A 30-minute call with a senior engineer about your goals, constraints and timeline.', output: 'An honest first view' },
  { title: 'Discovery and scoping', text: 'Workshops with your stakeholders to map users, systems and risks.', output: 'Scope, estimate and plan' },
  { title: 'Proposal and agreement', text: 'Team, milestones, budget and governance, signed with an NDA and IP assignment.', output: 'Signed statement of work' },
  { title: 'Build in sprints', text: 'Two-week sprints with working software demonstrated at the end of each one.', output: 'Working software every sprint' },
  { title: 'Launch and support', text: 'Release planning, monitoring and handover, then support if you want it.', output: 'Live product and documentation' },
];

const week = [
  { day: 'Mon', items: ['Stand-up', 'Sprint planning'] },
  { day: 'Tue', items: ['Stand-up', 'Design review'] },
  { day: 'Wed', items: ['Stand-up'] },
  { day: 'Thu', items: ['Stand-up', 'Backlog refinement'] },
  { day: 'Fri', items: ['Weekly status report', 'Sprint demo'] },
];

const governance = [
  { title: 'One accountable lead', text: 'A named delivery lead is your single point of contact for scope, quality, risks and timelines.' },
  { title: 'Your tools, not ours', text: 'We work in your chat, issue tracker and code repositories from day one.' },
  { title: 'Visible risks and budget', text: 'A shared log of risks, decisions and spend, reviewed with you every month.' },
  { title: 'Clear escalation', text: 'An agreed escalation path to our leadership, so nothing important waits.' },
];

/* CONFIRM: these are commitments Bizhawkz must be able to meet contractually. */
const clauses = [
  { title: 'Confidentiality', text: 'We sign your NDA, or ours, before you share anything confidential.' },
  { title: 'Intellectual property', text: 'All code, designs and documentation are assigned to you.' },
  { title: 'Accounts and access', text: 'Work lives in your repositories and cloud accounts, with named logins, multi-factor authentication and access removed when people leave.' },
  { title: 'Data protection', text: 'A data processing agreement under UK GDPR and EU GDPR. We handle personal data only as you instruct.' },
  { title: 'Secure development', text: 'Peer code review, dependency scanning and separate environments on every project.' },
  { title: 'Exit and handover', text: 'Full documentation and a handover whenever you want to take the work in-house. No lock-in.' },
];

const faqs = [
  { q: 'How do you manage the time difference?', a: 'Our core hours overlap with the UK and Central European working day. Stand-ups, reviews and workshops are scheduled inside that overlap, and urgent production issues follow an agreed support process.' },
  { q: 'Can you work alongside our in-house developers?', a: 'Yes. In a team extension, our engineers join your stand-ups, follow your coding standards and go through your code review. You keep day-to-day direction; we stay accountable for the quality of our people.' },
  { q: 'Who owns the code and intellectual property?', a: 'You do. The contract assigns all code, designs and documentation to you, and the work lives in your repositories and cloud accounts throughout the project.' },
  { q: 'How do you handle personal data?', a: 'We work as your data processor under UK GDPR and EU GDPR, sign a data processing agreement, and use anonymised or test data wherever possible.' },
  { q: 'Do you invoice in pounds or euros?', a: 'We can quote and invoice in GBP or EUR. Fixed-scope projects are billed by milestone; teams are billed monthly.' },
  { q: 'What happens after launch?', a: 'You can take the product in-house with full documentation and a handover, or keep us on a support and improvement plan. Either way, there is no lock-in.' },
];

/* CONFIRM: choose case studies the clients have approved for UK and EU marketing. */
const featured = ['tax-client-hub', 'docmitr', 'innent'];

/* ---------------------------------------------------------------------------
   Engagement model switcher
   --------------------------------------------------------------------------- */
function ModelSwitcher() {
  const [active, setActive] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = models[active];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : models.length - 1)) % models.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <div className="uk-switcher">
    <div className="uk-switch" role="tablist" aria-label="Engagement models" onKeyDown={onKey}>
      {models.map((x, i) => <button key={x.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`uk-tab-${x.id}`} aria-selected={active === i} aria-controls="uk-model-panel" tabIndex={active === i ? 0 : -1} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>
        {x.name}{x.id === 'extension' && <span className="uk-switch-tag">Most requested</span>}
      </button>)}
    </div>
    <div className="uk-model-panel" id="uk-model-panel" role="tabpanel" aria-labelledby={`uk-tab-${m.id}`}>
      <div className="uk-model-copy" key={m.id}>
        <h3>{m.tagline}</h3>
        <p className="uk-model-best">Best for {m.bestFor.charAt(0).toLowerCase() + m.bestFor.slice(1)}</p>
        <ul>{m.points.map(pt => <li key={pt}><Check size={17} aria-hidden="true" />{pt}</li>)}</ul>
        <p className="uk-model-billing">Billing: <strong>{m.billing}</strong></p>
      </div>
      <div className="uk-leads">
        <div className="uk-leads-head"><strong>Who leads what</strong><div className="uk-leads-scale" aria-hidden="true"><span>You</span><span>Shared</span><span>Bizhawkz</span></div></div>
        {leadAreas.map((area, i) => <div key={area} className="uk-lead-row">
          <span className="uk-lead-area">{area}</span>
          <div className="uk-lead-track" role="img" aria-label={`${area}: ${leadLabels[m.leads[i]]}`}>
            <span className="uk-lead-dot" data-lead={m.leads[i]} style={{ left: `${m.leads[i] * 50}%` }} />
          </div>
        </div>)}
      </div>
    </div>
  </div>;
}

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */
export default function UkEurope() {
  const featuredProjects = featured.map(s => projects.find(p => p.slug === s)).filter((p): p is (typeof projects)[number] => Boolean(p));
  /* CONFIRM: keep only the industries you want to lead with in the UK and Europe. */
  const industries = [...new Set(projects.map(p => p.category))];

  return <>
    {/* Hero */}
    <section className="home-hero uk-hero">
      <Container>
        <div className="uk-hero-grid">
          <Reveal>
            <div className="hero-kicker"><span className="status-dot" />Software development for the UK and Europe</div>
            <h1>Your engineering team, on UK and European time<span className="accent">.</span></h1>
            <p className="hero-lead">Senior software, AI and mobile engineers who work your hours, follow your governance and hand you everything they build.</p>
            <div className="hero-actions">
              <Button to="/contact">Book a free consultation</Button>
              <Button to="/work" secondary>See our work</Button>
            </div>
            <ul className="uk-hero-proof">
              <li><ShieldCheck size={17} aria-hidden="true" />UK GDPR and EU GDPR ready</li>
              <li><KeyRound size={17} aria-hidden="true" />You own the code and IP</li>
            </ul>
          </Reveal>
          <Reveal className="uk-hero-visual">
            <img src={img('hero-london.jpg')} alt="London skyline at dusk with Tower Bridge and the River Thames" fetchPriority="high" />
            <WorkingHours />
          </Reveal>
        </div>
        <div className="hero-bottom"><a href="#uk-who" className="scroll-cue" onClick={e => scrollToId(e, 'uk-who')}>Who we work with<ArrowDown size={16} /></a></div>
      </Container>
    </section>

    {/* Tools */}
    <section className="uk-tools" aria-labelledby="uk-tools-title">
      <Container>
        <p id="uk-tools-title">We work inside the tools your team already uses</p>
        <ul>{tools.map(t => <li key={t.name}><t.Icon aria-hidden="true" /><span>{t.name}</span></li>)}</ul>
      </Container>
    </section>

    {/* Who we work with */}
    <section id="uk-who" className="section">
      <Container>
        <div className="split-editorial uk-split">
          <Reveal>
            <p className="eyebrow">Who we work with</p>
            <h2>Built for teams that need to ship, not just hire.</h2>
            <p>We partner with UK and European businesses that have a real problem to solve and need a team that can own the engineering behind it.</p>
            <div className="uk-audiences">
              {audiences.map(a => <div key={a.title} className="uk-audience"><span className="uk-audience-icon"><a.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div><h3>{a.title}</h3><p>{a.text}</p></div></div>)}
            </div>
          </Reveal>
          <Reveal className="uk-photo-stack">
            <div className="uk-image-card"><img src={img('europe-frankfurt.jpg')} alt="Frankfurt skyline above the historic old town" loading="lazy" /></div>
            <div className="uk-photo-note"><Users size={18} aria-hidden="true" /><span><strong>{projects.length} delivered products</strong> across {industries.length} industries</span></div>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Problems */}
    <section className="section section-border">
      <Container>
        <SectionHeading eyebrow="Problems we solve" title={<>Start with the challenge,<br />not the technology.</>} description="The questions UK and European teams bring to us most often, and where we usually start." />
        <div className="uk-problems">
          {problems.map(p => <Link key={p.problem} to={`/services/${p.service}`} className="uk-problem">
            <span className="uk-problem-top"><span className="uk-problem-icon"><p.icon size={22} strokeWidth={1.7} aria-hidden="true" /></span><span className="uk-problem-go" aria-hidden="true"><ArrowUpRight size={18} /></span></span>
            <h3>{p.problem}</h3>
            <span className="uk-problem-link">{p.label}</span>
          </Link>)}
        </div>
      </Container>
    </section>

    {/* Engagement models */}
    <section className="section uk-models-section">
      <Container>
        <SectionHeading eyebrow="How we work together" title={<>Three ways to work<br />with Bizhawkz.</>} description="Choose a fully managed team, extend your in-house developers, or agree a fixed scope. You can switch models as your needs change." />
        <ModelSwitcher />

        <div className="split-editorial uk-split uk-inhouse">
          <Reveal className="uk-venn">
            <svg viewBox="0 0 520 360" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="ukVennA" x1="0" x2="1"><stop offset="0" stopColor="#00a9e6" stopOpacity=".18" /><stop offset="1" stopColor="#00a9e6" stopOpacity=".08" /></linearGradient>
                <linearGradient id="ukVennB" x1="0" x2="1"><stop offset="0" stopColor="#d770ff" stopOpacity=".08" /><stop offset="1" stopColor="#5754ff" stopOpacity=".18" /></linearGradient>
              </defs>
              <circle cx="185" cy="180" r="150" fill="url(#ukVennA)" stroke="#00a9e6" strokeOpacity=".45" />
              <circle cx="335" cy="180" r="150" fill="url(#ukVennB)" stroke="#5754ff" strokeOpacity=".45" />
            </svg>
            <div className="uk-venn-label is-left"><strong>Your team</strong><span>Product ownership</span><span>Priorities</span><span>Domain knowledge</span></div>
            <div className="uk-venn-label is-mid"><strong>Shared</strong><span>One backlog</span><span>One codebase</span><span>One definition of done</span></div>
            <div className="uk-venn-label is-right"><strong>Bizhawkz</strong><span>Engineering</span><span>Delivery lead</span><span>Quality assurance</span></div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">With your in-house team</p>
            <h2>One team, not two.</h2>
            <p>When we work alongside your developers, roles are agreed on day one so nobody wonders who decides.</p>
            <ul className="uk-checks">{['You keep product ownership and the final say on priorities.', 'Our delivery lead is accountable for our people, quality and timelines.', 'Documentation and knowledge transfer are part of every sprint.'].map(s => <li key={s}><Check size={18} aria-hidden="true" />{s}</li>)}</ul>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Delivery process */}
    <section className="section section-border">
      <Container>
        <SectionHeading eyebrow="Delivery model" title={<>From first call<br />to live product.</>} description="A clear path with a visible output at every step, so you always know what you are paying for." />
        <ol className="uk-steps">
          {steps.map((s, i) => <li key={s.title} className="uk-step">
            <span className="uk-step-node">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="uk-step-output"><Check size={14} aria-hidden="true" />{s.output}</span>
          </li>)}
        </ol>
      </Container>
    </section>

    {/* Communication and governance */}
    <section className="section">
      <Container>
        <div className="split-editorial uk-split uk-governance">
          <Reveal className="uk-week-visual">
            <div className="uk-image-card uk-image-tall"><img src={img('video-call.jpg')} alt="A team member on a video call with colleagues" loading="lazy" /></div>
            <div className="uk-week" aria-label="A typical week with Bizhawkz">
              <strong>A typical sprint week</strong>
              {week.map(d => <div key={d.day} className="uk-week-row"><span className="uk-week-day">{d.day}</span><div>{d.items.map(it => <span key={it} className={`uk-week-chip${it === 'Sprint demo' ? ' is-demo' : it === 'Weekly status report' ? ' is-report' : ''}`}>{it}</span>)}</div></div>)}
            </div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Communication and governance</p>
            <h2>Distance should never mean less visibility.</h2>
            <p>You get the transparency of an in-house team, with a rhythm agreed before the first sprint.</p>
            <dl className="uk-gov-list">
              {governance.map(g => <div key={g.title}><dt>{g.title}</dt><dd>{g.text}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Security, compliance and IP */}
    <section className="uk-security" style={{ ['--uk-security-img' as string]: `url("${img('security.jpg')}")` }}>
      <Container>
        <div className="uk-security-grid">
          <Reveal className="uk-security-head">
            <p className="eyebrow">Security, compliance and IP</p>
            <h2>Your data, your code, your control.</h2>
            <p>Working with an offshore partner should not mean giving anything up. These protections are written into every engagement, not promised in a sales call.</p>
            <div className="uk-security-seals" aria-label="Documents you sign with us">
              {['NDA', 'Data processing agreement', 'IP assignment'].map(s => <span key={s}><FileCheck2 size={16} aria-hidden="true" />{s}</span>)}
            </div>
          </Reveal>
          <Reveal className="uk-contract">
            <div className="uk-contract-head"><span className="uk-contract-mark" aria-hidden="true" /><div><strong>Your Bizhawkz agreement</strong><span>Included as standard</span></div></div>
            <ol>{clauses.map(c => <li key={c.title}><Check size={16} aria-hidden="true" /><div><strong>{c.title}</strong><span>{c.text}</span></div></li>)}</ol>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Case studies */}
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Case studies" title={<>Proof, not<br />promises.</>} description="Products we have designed and engineered, from clinical software to booking platforms and practice management." link={{ to: '/work', label: 'View all case studies' }} />
        <ul className="uk-industries" aria-label="Industries we have delivered for">
          {industries.map(c => <li key={c}>{c}</li>)}
        </ul>
        <div className="work-grid">{featuredProjects.map(p => <CaseStudyCard key={p.slug} project={p} />)}</div>
      </Container>
    </section>

    {/* FAQ */}
    <section className="section section-border">
      <Container>
        <div className="uk-faq-layout">
          <Reveal><p className="eyebrow">Questions</p><h2>What UK and European teams ask us first.</h2><p>Something else on your mind? Ask it in your consultation.</p><TextLink to="/contact">Ask us a question</TextLink></Reveal>
          <div className="uk-faq">
            {faqs.map(f => <details key={f.q} className="problem-card"><summary><h3>{f.q}</h3><ChevronDown size={22} aria-hidden="true" /></summary><div className="problem-body"><p>{f.a}</p></div></details>)}
          </div>
        </div>
      </Container>
    </section>

    {/* Consultation offer */}
    <section className="section uk-consult-section">
      <Container>
        <Reveal className="uk-consult">
          <div className="uk-consult-image"><img src={img('consultation.jpg')} alt="Colleagues shaking hands across a meeting table" loading="lazy" /></div>
          <div className="uk-consult-body">
            <p className="eyebrow"><span className="status-dot" />Free consultation</p>
            <h2>Talk to a senior engineer, not a salesperson.</h2>
            <p>Book a free 30-minute call. Bring the problem, the idea or the stalled project.</p>
            {/* CONFIRM: the follow-up promise below. */}
            <ul>
              {['An honest view of the right approach, the risks and the team shape', 'A recommended engagement model and a rough budget range', 'A written summary of next steps within three working days'].map(s => <li key={s}><Check size={17} aria-hidden="true" />{s}</li>)}
            </ul>
            <div className="hero-actions"><Button to="/contact">Book your consultation</Button><Button to="/approach" secondary>How we work</Button></div>
            <p className="uk-consult-note">No obligation. We are happy to sign your NDA before the call.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  </>;
}
