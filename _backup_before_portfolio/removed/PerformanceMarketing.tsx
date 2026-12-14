import { useId, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowDown, ArrowUpRight, BarChart3, Bot, Check, ChevronDown, Code2, Eye, FileCheck2, Gauge, Layers3,
  Megaphone, MousePointerClick, Search, Share2, Sparkles, Target, Wallet,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole, SiGoogletagmanager, SiInstagram, SiMeta, SiSemrush, SiTiktok, SiYoutube } from 'react-icons/si';
import { Button, Container, Reveal, SectionHeading, TextLink } from '../components/Primitives';
import { publicAsset, scrollToId } from '../lib/runtime';

/* Performance marketing landing page: /performance-marketing-agency-uk-europe
   Content to confirm before launch is marked "CONFIRM" in the comments.
   All figures in the hero console, weekly report and AI answer card are examples, and are labelled as such on the page. */

const img = (name: string) => publicAsset(`/images/performance-marketing/${name}`);

/* ---------------------------------------------------------------------------
   Hero: growth console (sample data)
   --------------------------------------------------------------------------- */
const consoleViews = [
  { id: 'all', label: 'All channels', series: [22, 26, 25, 31, 36, 34, 42, 47, 45, 55, 61, 68], kpis: [['Leads', '1,284', '+18%'], ['Cost per lead', '£21.40', '−12%'], ['Return on ad spend', '4.6×', '+0.8']] },
  { id: 'search', label: 'Search and AI', series: [14, 15, 18, 19, 23, 26, 27, 32, 36, 39, 45, 50], kpis: [['Organic leads', '412', '+24%'], ['Top-3 keywords', '63', '+11'], ['AI answer citations', '38', '+9']] },
  { id: 'paid', label: 'Paid ads', series: [30, 28, 35, 33, 41, 46, 43, 52, 58, 55, 63, 70], kpis: [['Paid leads', '698', '+15%'], ['Cost per lead', '£24.10', '−14%'], ['Return on ad spend', '5.1×', '+0.9']] },
  { id: 'social', label: 'Social', series: [10, 14, 13, 18, 17, 22, 27, 25, 31, 34, 33, 40], kpis: [['Social leads', '174', '+21%'], ['Engagement rate', '4.8%', '+1.1'], ['Cost per lead', '£17.90', '−9%']] },
] as const;

function GrowthConsole() {
  const [active, setActive] = useState(0);
  const gradient = useId();
  const v = consoleViews[active];
  const W = 400, H = 150, max = 76;
  const pts = v.series.map((y, i) => [(i / (v.series.length - 1)) * W, H - (y / max) * H] as const);
  // Smooth line through the points.
  const line = pts.reduce((d, [x, y], i) => { if (!i) return `M${x},${y}`; const [px, py] = pts[i - 1]; const cx = (px + x) / 2; return `${d} C${cx},${py} ${cx},${y} ${x},${y}`; }, '');
  const [lx, ly] = pts[pts.length - 1];
  return <div className="pm-console">
    <div className="pm-console-bar"><span /><span /><span /><strong>Growth console</strong><em>Sample data</em></div>
    <div className="pm-console-tabs" role="group" aria-label="Channel shown in the sample chart">
      {consoleViews.map((c, i) => <button key={c.id} type="button" aria-pressed={active === i} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>{c.label}</button>)}
    </div>
    <div className="pm-console-chart" role="img" aria-label={`Sample chart: leads from ${v.label.toLowerCase()} rising over twelve weeks`}>
      <svg viewBox={`0 -8 ${W} ${H + 16}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs><linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5754ff" stopOpacity=".28" /><stop offset="1" stopColor="#5754ff" stopOpacity="0" /></linearGradient></defs>
        {[0.25, 0.5, 0.75].map(g => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="pm-console-grid" />)}
        <path key={`${v.id}-area`} d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#${gradient})`} className="pm-console-area" />
        <path key={v.id} d={line} className="pm-console-line" />
      </svg>
      <span key={`${v.id}-dot`} className="pm-console-dot" style={{ left: `${(lx / W) * 100}%`, top: `${((ly + 8) / (H + 16)) * 100}%` }} aria-hidden="true" />
      <div className="pm-console-axis" aria-hidden="true"><span>Week 1</span><span>Week 6</span><span>Week 12</span></div>
    </div>
    <dl className="pm-console-kpis" key={`${v.id}-kpis`}>
      {v.kpis.map(([label, value, change]) => <div key={label}><dt>{label}</dt><dd>{value}<span>{change}</span></dd></div>)}
    </dl>
  </div>;
}

/* ---------------------------------------------------------------------------
   Content
   --------------------------------------------------------------------------- */
const platforms = [
  { Icon: SiGoogleads, name: 'Google Ads' }, { Icon: SiMeta, name: 'Meta Ads' }, { Icon: FaLinkedin, name: 'LinkedIn Ads' },
  { Icon: SiInstagram, name: 'Instagram' }, { Icon: SiTiktok, name: 'TikTok' }, { Icon: SiYoutube, name: 'YouTube' },
  { Icon: SiGoogleanalytics, name: 'Google Analytics' }, { Icon: SiGooglesearchconsole, name: 'Search Console' },
  { Icon: SiGoogletagmanager, name: 'Tag Manager' }, { Icon: SiSemrush, name: 'Semrush' },
];

const symptoms = [
  { icon: MousePointerClick, problem: 'Traffic is growing, but enquiries and sales are not.', fix: 'Tracking and landing pages' },
  { icon: Wallet, problem: 'Ad spend keeps rising while returns stay unclear.', fix: 'Paid media audit' },
  { icon: Bot, problem: 'Your brand is missing from search results and AI answers.', fix: 'AEO and SEO' },
  { icon: Target, problem: 'Leads arrive, but too few are the right fit.', fix: 'Targeting and qualification' },
  { icon: BarChart3, problem: 'Reports show clicks and impressions, not revenue.', fix: 'Analytics and attribution' },
  { icon: Share2, problem: 'Social posts go out, but nothing comes back.', fix: 'Social strategy' },
];

const funnelStages = ['Get discovered', 'Get considered', 'Convert', 'Come back'];
/** How strongly each channel works at each funnel stage: 0 = light, 1 = supporting, 2 = main job. */
type Strength = 0 | 1 | 2;
const channels: { id: string; name: string; icon: typeof Search; headline: string; summary: string; points: string[]; measures: string[]; funnel: Strength[] }[] = [
  {
    id: 'search', name: 'AEO and SEO', icon: Search, headline: 'Rank in search. Get cited in AI answers.',
    summary: 'Technical SEO, content and structured data that help people find you on Google and in answers from ChatGPT, Gemini and Perplexity.',
    points: ['Technical audit and fixes: speed, crawling, structured data', 'Content planned around the questions your buyers ask', 'Authority building through digital PR and quality links'],
    measures: ['Organic leads', 'Keyword rankings', 'AI answer citations'], funnel: [2, 2, 1, 0],
  },
  {
    id: 'paid', name: 'Paid advertising', icon: Megaphone, headline: 'Ad spend you can account for, line by line.',
    summary: 'Search, social and display campaigns on Google, Meta and LinkedIn, with clear targeting, constant testing and budget control.',
    points: ['Account structure built around your margins and goals', 'New creative and audience tests every week', 'Budget moved to what converts, not what gets clicks'],
    measures: ['Cost per lead', 'Return on ad spend', 'Conversion rate'], funnel: [1, 2, 2, 1],
  },
  {
    id: 'social', name: 'Social media', icon: Share2, headline: 'A presence people want to follow.',
    summary: 'Consistent profiles, content calendars and community engagement that build reach and trust on the platforms your customers use.',
    points: ['A monthly content calendar in your brand voice', 'Profiles optimised for search and conversion', 'Community management and social listening'],
    measures: ['Reach', 'Engagement rate', 'Social leads'], funnel: [2, 1, 0, 2],
  },
  {
    id: 'cro', name: 'Analytics and CRO', icon: Gauge, headline: 'More customers from the traffic you already have.',
    summary: 'Conversion tracking, landing page optimisation and reporting that tie every channel to leads, sales and cost per acquisition.',
    points: ['Conversion tracking set up, tested and documented', 'Landing pages designed and built by our own engineers', 'A/B tests on headlines, offers and forms'],
    measures: ['Conversion rate', 'Cost per acquisition', 'Revenue by channel'], funnel: [0, 1, 2, 1],
  },
];

const reasons = [
  { icon: Code2, title: 'Engineers behind the marketers', text: 'Landing pages, tracking and CRM integrations are built in-house, so nothing waits on a third party.' },
  { icon: Eye, title: 'Tracking before spend', text: 'We fix measurement first. If we cannot measure a campaign, we do not scale it.' },
  { icon: Layers3, title: 'One team, every channel', text: 'Search, paid and social are planned together, so channels support each other instead of competing.' },
  { icon: Sparkles, title: 'Ready for AI search', text: 'Your content is structured for answer engines as well as traditional search results.' },
];

const steps = [
  { title: 'Free growth audit', text: 'We review your ad accounts, tracking and search visibility, and show you where budget is leaking.', output: 'Audit with priorities' },
  { title: 'Strategy and tracking', text: 'Goals, budgets and channel mix are agreed. Conversion tracking is fixed before anything launches.', output: '90-day plan and clean data' },
  { title: 'Launch', text: 'Campaigns, content and landing pages go live in a controlled order.', output: 'Live campaigns' },
  { title: 'Test and optimise', text: 'Weekly tests on creative, audiences, keywords and pages, each with a clear hypothesis.', output: 'Weekly test log' },
  { title: 'Scale and report', text: 'Budget moves to what works. A monthly review sets the next priorities with you.', output: 'Monthly performance review' },
];

/* CONFIRM: these are commitments Bizhawkz must be able to meet in every engagement. */
const transparency = [
  { title: 'You own the accounts', text: 'Ad accounts, analytics and data are set up in your name and stay yours if we part ways.' },
  { title: 'One live dashboard', text: 'Spend, leads and cost per acquisition for every channel, available whenever you want to look.' },
  { title: 'Plain-English reporting', text: 'A short weekly summary and a monthly review call. No vanity metrics.' },
  { title: 'Fees separate from spend', text: 'Our management fee is agreed up front. Your ad budget goes directly to the platforms.' },
];

const weeklyReport = [
  { tag: 'Tested', text: '3 new ad creatives against the current best' },
  { tag: 'Paused', text: '2 keywords spending without converting' },
  { tag: 'Moved', text: '15% of budget to the top campaign' },
  { tag: 'Next', text: 'New landing page headline test' },
];

const faqs = [
  { q: 'How soon will we see results?', a: 'Paid campaigns start producing data within the first weeks, and we optimise from there. SEO and AEO build more slowly and usually take several months to show their full effect. Your plan sets expectations for each channel.' },
  { q: 'What budget do we need?', a: 'It depends on your market, your margins and your goals. The free audit includes a recommended starting budget. We prefer to start small, prove a channel works, and then scale it.' },
  { q: 'Do you guarantee rankings or return on ad spend?', a: 'No, and nobody honestly can. We commit to accurate tracking, a steady rhythm of tests and transparent reporting against the targets we agree with you.' },
  { q: 'Who owns the ad accounts and the data?', a: 'You do. Accounts are created in your name or we are added to the ones you already have. If we stop working together, everything stays with you.' },
  /* CONFIRM: the minimum term below. */
  { q: 'Is there a minimum contract?', a: 'We recommend an initial three months so tests have time to produce reliable data. The exact terms are set out in your proposal before you commit to anything.' },
  { q: 'Can you work with our in-house marketing team?', a: 'Yes. We can run everything, take on specific channels, or support your team with tracking, landing pages and reporting.' },
];

/* ---------------------------------------------------------------------------
   Channel switcher with funnel
   --------------------------------------------------------------------------- */
function ChannelSwitcher() {
  const [active, setActive] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = channels[active];
  const strengthLabel = ['Light touch', 'Supporting role', 'Main job'];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : channels.length - 1)) % channels.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <div className="uk-switcher">
    <div className="uk-switch" role="tablist" aria-label="Marketing channels" onKeyDown={onKey}>
      {channels.map((x, i) => <button key={x.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`pm-tab-${x.id}`} aria-selected={active === i} aria-controls="pm-channel-panel" tabIndex={active === i ? 0 : -1} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>
        <x.icon size={17} aria-hidden="true" />{x.name}
      </button>)}
    </div>
    <div className="uk-model-panel" id="pm-channel-panel" role="tabpanel" aria-labelledby={`pm-tab-${c.id}`}>
      <div className="uk-model-copy" key={c.id}>
        <h3>{c.headline}</h3>
        <p className="uk-model-best">{c.summary}</p>
        <ul>{c.points.map(pt => <li key={pt}><Check size={17} aria-hidden="true" />{pt}</li>)}</ul>
        <div className="pm-measures"><span>We measure</span>{c.measures.map(m => <em key={m}>{m}</em>)}</div>
      </div>
      <div className="uk-leads pm-funnel">
        <div className="pm-funnel-head"><strong>Where it works in your funnel</strong><span>{c.name}</span></div>
        <ol>
          {funnelStages.map((stage, i) => <li key={stage} data-strength={c.funnel[i]} style={{ ['--w' as string]: `${100 - i * 14}%` }}>
            <span className="pm-funnel-bar"><b>{stage}</b></span>
            <span className="pm-funnel-note">{strengthLabel[c.funnel[i]]}</span>
          </li>)}
        </ol>
      </div>
    </div>
  </div>;
}

/* ---------------------------------------------------------------------------
   Budget calculator (uses the visitor's own numbers; not a forecast)
   --------------------------------------------------------------------------- */
const currencies = [{ code: 'GBP', symbol: '£' }, { code: 'EUR', symbol: '€' }, { code: 'USD', symbol: '$' }] as const;

function Calculator() {
  const [cur, setCur] = useState(0);
  const [budget, setBudget] = useState(5000);
  const [cpc, setCpc] = useState(1.5);
  const [rate, setRate] = useState(3);
  const [value, setValue] = useState(180);
  const money = (n: number, digits = 0) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: currencies[cur].code, maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);
  const num = (n: number) => new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(n);
  const clicks = budget / cpc;
  const sales = clicks * (rate / 100);
  const revenue = sales * value;
  const roas = revenue / budget;
  const cpa = budget / sales;
  const lift = clicks * ((rate + 1) / 100) * value - revenue;
  const fields = [
    { id: 'budget', label: 'Monthly ad budget', min: 500, max: 50000, step: 500, val: budget, set: setBudget, show: money(budget) },
    { id: 'cpc', label: 'Average cost per click', min: 0.2, max: 10, step: 0.1, val: cpc, set: setCpc, show: money(cpc, 2) },
    { id: 'rate', label: 'Conversion rate', min: 0.5, max: 15, step: 0.5, val: rate, set: setRate, show: `${rate}%` },
    { id: 'value', label: 'Average value of a sale', min: 10, max: 5000, step: 10, val: value, set: setValue, show: money(value) },
  ];
  return <div className="pm-calc">
    <div className="pm-calc-inputs">
      <div className="pm-calc-top"><strong>Your numbers</strong>
        <div className="pm-calc-currency" role="group" aria-label="Currency">{currencies.map((c, i) => <button key={c.code} type="button" aria-pressed={cur === i} aria-label={c.code} className={cur === i ? 'is-active' : ''} onClick={() => setCur(i)}>{c.symbol}</button>)}</div>
      </div>
      {fields.map(f => <div key={f.id} className="pm-field">
        <label htmlFor={`pm-${f.id}`}><span>{f.label}</span><output htmlFor={`pm-${f.id}`}>{f.show}</output></label>
        <input id={`pm-${f.id}`} type="range" min={f.min} max={f.max} step={f.step} value={f.val} onChange={e => f.set(Number(e.target.value))} style={{ ['--fill' as string]: `${((f.val - f.min) / (f.max - f.min)) * 100}%` }} />
      </div>)}
    </div>
    <div className="pm-calc-result" aria-live="polite">
      <p className="pm-calc-label">Estimated monthly revenue from ads</p>
      <p className="pm-calc-big">{money(revenue)}</p>
      <dl>
        <div><dt>Clicks</dt><dd>{num(clicks)}</dd></div>
        <div><dt>Sales or leads</dt><dd>{num(sales)}</dd></div>
        <div><dt>Return on ad spend</dt><dd>{roas.toFixed(1)}×</dd></div>
        <div><dt>Cost per acquisition</dt><dd>{money(cpa, 2)}</dd></div>
      </dl>
      <p className="pm-calc-lift"><Sparkles size={16} aria-hidden="true" /><span>Lift your conversion rate by one point and the same budget returns <strong>{money(lift)}</strong> more each month.</span></p>
      <p className="pm-calc-note">A simple model based on the numbers you enter. It is not a forecast or a guarantee.</p>
    </div>
  </div>;
}

/* ---------------------------------------------------------------------------
   Page
   --------------------------------------------------------------------------- */
export default function PerformanceMarketing() {
  return <>
    {/* Hero */}
    <section className="home-hero uk-hero pm-hero">
      <Container>
        <div className="uk-hero-grid">
          <Reveal>
            <div className="hero-kicker"><span className="status-dot" />Performance marketing agency</div>
            <h1>Marketing you can measure, down to the last click<span className="accent">.</span></h1>
            <p className="hero-lead">SEO, AI search, paid ads and social, run as one growth system and judged on leads, sales and cost per acquisition.</p>
            <div className="hero-actions">
              <Button to="/contact">Get a free growth audit</Button>
              <a href="#pm-channels" className="button button-outline" onClick={e => scrollToId(e, 'pm-channels')}>Explore the channels<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <ul className="uk-hero-proof">
              <li><FileCheck2 size={17} aria-hidden="true" />You own the accounts and data</li>
              <li><BarChart3 size={17} aria-hidden="true" />Reported against revenue, not clicks</li>
            </ul>
          </Reveal>
          <Reveal className="pm-hero-visual">
            <span className="pm-orb is-a" aria-hidden="true" /><span className="pm-orb is-b" aria-hidden="true" />
            <GrowthConsole />
            <div className="pm-float is-top" aria-hidden="true"><Search size={16} /><span>Search</span></div>
            <div className="pm-float is-mid" aria-hidden="true"><Megaphone size={16} /><span>Paid</span></div>
            <div className="pm-float is-low" aria-hidden="true"><Share2 size={16} /><span>Social</span></div>
          </Reveal>
        </div>
        <div className="hero-bottom"><a href="#pm-symptoms" className="scroll-cue" onClick={e => scrollToId(e, 'pm-symptoms')}>Does this sound familiar?<ArrowDown size={16} /></a></div>
      </Container>
    </section>

    {/* Platforms */}
    <section className="uk-tools" aria-labelledby="pm-platforms-title">
      <Container>
        <p id="pm-platforms-title">The platforms we plan, run and measure</p>
        <ul>{platforms.map(t => <li key={t.name}><t.Icon aria-hidden="true" /><span>{t.name}</span></li>)}</ul>
      </Container>
    </section>

    {/* Symptoms */}
    <section id="pm-symptoms" className="section">
      <Container>
        <SectionHeading eyebrow="Where growth gets stuck" title="Busy marketing is not the same as growth." description="The problems we hear most often, and where we usually start fixing them." />
        <div className="uk-problems">
          {symptoms.map(p => <a key={p.problem} href="#pm-channels" className="uk-problem" onClick={e => scrollToId(e, 'pm-channels')}>
            <span className="uk-problem-top"><span className="uk-problem-icon"><p.icon size={22} strokeWidth={1.7} aria-hidden="true" /></span><span className="uk-problem-go" aria-hidden="true"><ArrowUpRight size={18} /></span></span>
            <h3>{p.problem}</h3>
            <span className="uk-problem-link">We start with: {p.fix}</span>
          </a>)}
        </div>
      </Container>
    </section>

    {/* Channels */}
    <section id="pm-channels" className="section uk-models-section">
      <Container>
        <SectionHeading eyebrow="What we do" title={<>Four channels,<br />one growth system.</>} description="Each channel has a job in your funnel. We plan them together so every one earns its budget." />
        <ChannelSwitcher />
      </Container>
    </section>

    {/* Why Bizhawkz */}
    <section className="section">
      <Container>
        <div className="split-editorial uk-split">
          <Reveal>
            <p className="eyebrow">Why Bizhawkz</p>
            <h2>A marketing team with an engineering team behind it.</h2>
            <p>Most agencies stop at the ad. We also build the page it lands on, the tracking behind it and the systems your leads flow into.</p>
            <div className="uk-audiences">
              {reasons.map(a => <div key={a.title} className="uk-audience"><span className="uk-audience-icon"><a.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div><h3>{a.title}</h3><p>{a.text}</p></div></div>)}
            </div>
          </Reveal>
          <Reveal className="uk-photo-stack">
            <div className="uk-image-card"><img src={img('growth-charts.jpg')} alt="A marketer reviewing rising performance charts in a meeting room" loading="lazy" /></div>
            <div className="uk-photo-note"><Target size={18} aria-hidden="true" /><span><strong>One goal across channels:</strong> lower cost per customer</span></div>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Calculator */}
    <section className="section section-border pm-calc-section">
      <Container>
        <SectionHeading eyebrow="Run the numbers" title="See what your budget could be doing." description="Move the sliders to match your business. The biggest gains often come from conversion rate, not from more spend." />
        <Reveal><Calculator /></Reveal>
      </Container>
    </section>

    {/* Process */}
    <section className="section">
      <Container>
        <SectionHeading eyebrow="How it works" title={<>From audit<br />to steady growth.</>} description="A clear path with a visible output at every step, so you always know what you are paying for." />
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

    {/* Transparency */}
    <section className="section section-border">
      <Container>
        <div className="split-editorial uk-split uk-governance">
          <Reveal className="uk-week-visual">
            <div className="uk-image-card uk-image-tall"><img src={img('campaign-workshop.jpg')} alt="A marketing team planning a campaign at a whiteboard" loading="lazy" /></div>
            <div className="uk-week pm-report" aria-label="Example of a weekly summary from Bizhawkz">
              <strong>Your weekly summary</strong><span className="pm-report-sample">Example</span>
              {weeklyReport.map(r => <div key={r.tag} className="pm-report-row"><span className={`uk-week-chip${r.tag === 'Next' ? ' is-demo' : r.tag === 'Moved' ? ' is-report' : ''}`}>{r.tag}</span><p>{r.text}</p></div>)}
            </div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Reporting and ownership</p>
            <h2>No black boxes. No vanity metrics.</h2>
            <p>You always know what was spent, what was tested and what it returned.</p>
            <dl className="uk-gov-list">
              {transparency.map(g => <div key={g.title}><dt>{g.title}</dt><dd>{g.text}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* AEO banner */}
    <section className="uk-security pm-aeo" style={{ ['--uk-security-img' as string]: `url("${img('team-insight.jpg')}")` }}>
      <Container>
        <div className="uk-security-grid">
          <Reveal className="uk-security-head">
            <p className="eyebrow">Answer engine optimisation</p>
            <h2>Be the answer, not just a result.</h2>
            <p>Buyers now ask ChatGPT, Gemini and Perplexity before they open a search engine. We structure your content so AI assistants can find it, understand it and cite your brand.</p>
            <div className="uk-security-seals" aria-label="What AEO work includes">
              {['Structured data', 'Question-led content', 'Brand and entity signals'].map(s => <span key={s}><Check size={16} aria-hidden="true" />{s}</span>)}
            </div>
          </Reveal>
          <Reveal className="pm-answer" >
            <div className="pm-answer-q"><span>Which agencies should I shortlist for…</span></div>
            <div className="pm-answer-a">
              <div className="pm-answer-head"><Bot size={18} aria-hidden="true" /><strong>AI answer</strong><em>Illustration</em></div>
              <i style={{ width: '94%' }} /><i style={{ width: '82%' }} />
              <p><span className="pm-answer-brand">Your brand</span> is frequently recommended for…</p>
              <i style={{ width: '88%' }} /><i style={{ width: '56%' }} />
              <div className="pm-answer-sources"><span>Sources</span><b>yourwebsite.com</b><b className="is-muted" /><b className="is-muted" /></div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* FAQ */}
    <section className="section">
      <Container>
        <div className="uk-faq-layout">
          <Reveal><p className="eyebrow">Questions</p><h2>What marketing leaders ask us first.</h2><p>Something else on your mind? Ask it in your audit call.</p><TextLink to="/contact">Ask us a question</TextLink></Reveal>
          <div className="uk-faq">
            {faqs.map(f => <details key={f.q} className="problem-card"><summary><h3>{f.q}</h3><ChevronDown size={22} aria-hidden="true" /></summary><div className="problem-body"><p>{f.a}</p></div></details>)}
          </div>
        </div>
      </Container>
    </section>

    {/* Audit offer */}
    <section className="section uk-consult-section">
      <Container>
        <Reveal className="uk-consult">
          <div className="uk-consult-image"><img src={img('consultation.jpg')} alt="Colleagues shaking hands across a meeting table" loading="lazy" /></div>
          <div className="uk-consult-body">
            <p className="eyebrow"><span className="status-dot" />Free growth audit</p>
            <h2>Find out where your budget is leaking.</h2>
            <p>Share access to your accounts or simply tell us your goals. We will come back with findings you can act on, with or without us.</p>
            {/* CONFIRM: the audit contents and the five-working-day promise below. */}
            <ul>
              {['A review of your ad accounts, tracking and search visibility', 'The three changes most likely to lower your cost per customer', 'A recommended channel mix and starting budget, within five working days'].map(s => <li key={s}><Check size={17} aria-hidden="true" />{s}</li>)}
            </ul>
            <div className="hero-actions"><Button to="/contact">Book your free audit</Button><Button to="/services/performance-marketing" secondary>About the service</Button></div>
            <p className="uk-consult-note">No obligation. Read-only access is all we need.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  </>;
}
