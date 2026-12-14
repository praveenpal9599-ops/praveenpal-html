import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowUpRight, BarChart3, Building2, Check, ChevronDown, CloudCog, CarFront, Dumbbell, FileCheck2, Gamepad2,
  Gift, Hotel, KeyRound, Landmark, LayoutDashboard, Megaphone, Palette, PawPrint, Pill, QrCode, Scissors, ShieldCheck,
  ShoppingBasket, Smartphone, Stethoscope, Store, Users, Utensils, Wallet,
} from 'lucide-react';
import { Button, Container, Reveal, SectionHeading, TextLink } from '../components/Primitives';
import { publicAsset, scrollToId } from '../lib/runtime';

/* White-label rewards, discounts & more landing page: /rewards-discounts-portal-and-app
   Content to confirm before launch is marked "CONFIRM" in the comments. */

const img = (name: string) => publicAsset(`/images/uk-europe/${name}`);
const shot = (name: string) => publicAsset(`/images/rewards-portal/${name}`);

/* ---------------------------------------------------------------------------
   Live brand preview (hero): the buyer types a name and picks a colour
   --------------------------------------------------------------------------- */
const swatches = [
  { name: 'Crimson', value: '#e11d2a' }, { name: 'Ocean', value: '#0b84d8' }, { name: 'Emerald', value: '#10936a' },
  { name: 'Violet', value: '#6d4aff' }, { name: 'Amber', value: '#d98a00' },
];

function BrandPreview() {
  const [name, setName] = useState('Your Brand');
  const [color, setColor] = useState(swatches[0].value);
  const label = name.trim() || 'Your Brand';
  return <div className="rw-brand" style={{ ['--rw-c' as string]: color }}>
    <div className="rw-brand-head">
      <div><strong>Make it yours in seconds</strong><span>Name and colour, applied across app, portal and card</span></div>
      <span className="rw-brand-badge"><Palette size={14} aria-hidden="true" />Live preview</span>
    </div>
    <div className="rw-brand-body">
      <div className="rw-card" aria-label={`Preview of a virtual membership card for ${label}`}>
        <span className="rw-card-name">{label}</span>
        <span className="rw-card-qr" aria-hidden="true"><QrCode size={34} strokeWidth={1.6} /></span>
        <span className="rw-card-meta"><span>Gold member</span><span>Virtual card</span></span>
      </div>
      <div className="rw-brand-controls">
        <label htmlFor="rw-brand-name">Your brand name</label>
        <input id="rw-brand-name" type="text" value={name} maxLength={22} onChange={e => setName(e.target.value)} autoComplete="off" />
        <div className="rw-swatches" role="radiogroup" aria-label="Brand colour">
          {swatches.map(s => <button key={s.value} type="button" role="radio" aria-checked={color === s.value} aria-label={s.name} className={color === s.value ? 'is-active' : ''} style={{ background: s.value }} onClick={() => setColor(s.value)} />)}
        </div>
      </div>
    </div>
  </div>;
}

/* ---------------------------------------------------------------------------
   Content
   --------------------------------------------------------------------------- */
const categories = [
  { Icon: Utensils, name: 'Restaurants and cafes' }, { Icon: Stethoscope, name: 'Healthcare' }, { Icon: Pill, name: 'Pharmacy' },
  { Icon: Scissors, name: 'Salons' }, { Icon: Dumbbell, name: 'Fitness' }, { Icon: Hotel, name: 'Hotels' },
  { Icon: PawPrint, name: 'Pet care' }, { Icon: CarFront, name: 'Automotive' }, { Icon: ShoppingBasket, name: 'Grocery' },
  { Icon: Gamepad2, name: 'Entertainment' },
];

const audiences = [
  { icon: Store, title: 'Business associations and chambers', text: 'Give members a benefit they use every week, and give local merchants a reason to join.' },
  { icon: Landmark, title: 'Banks, telcos and fintechs', text: 'Add a rewards and perks layer to your existing customer app without building it from scratch.' },
  { icon: Building2, title: 'Malls, franchises and retail groups', text: 'Run one membership across many outlets and bring shoppers back to all of them.' },
  { icon: Users, title: 'Employers, clubs and communities', text: 'Offer staff, residents or members everyday discounts under your own name.' },
];

const problems = [
  { icon: Wallet, problem: 'Customers carry a card for every shop, and use none.', service: 'mobile-app-development', label: 'One virtual card in the app' },
  { icon: Megaphone, problem: 'Local merchants have no simple way to win repeat visits.', service: 'custom-software-development', label: 'Merchant portal and offers' },
  { icon: Gift, problem: 'You want recurring revenue, not a one-off campaign.', service: 'product-design', label: 'Tiered membership plans' },
  { icon: Smartphone, problem: 'You need an iOS and Android presence this quarter, not next year.', service: 'mobile-app-development', label: 'Published under your account' },
  { icon: BarChart3, problem: 'You cannot see who redeems what, or where.', service: 'data-analytics', label: 'Redemption and member data' },
  { icon: CloudCog, problem: 'Hosting, updates and support would stretch your team.', service: 'cloud-development', label: 'Managed by Bizhawkz' },
];

/** Who leads each area in each package: 0 = you, 1 = shared, 2 = Bizhawkz. */
type Lead = 0 | 1 | 2;
const leadAreas = ['Brand, name and content', 'Partner and merchant onboarding', 'Hosting and app-store publishing', 'Feature roadmap'];
const leadLabels = ['You lead', 'Shared', 'We lead'];
const models: { id: string; name: string; tagline: string; bestFor: string; points: string[]; billing: string; leads: Lead[] }[] = [
  {
    id: 'launch', name: 'Ready-to-launch', tagline: 'The proven platform, in your brand.',
    bestFor: 'Organisations that want to be live quickly with a platform that already works.',
    points: ['Member app for iOS and Android, merchant portal, admin console and website', 'Your name, logo, colours and content applied everywhere', 'We publish the apps and host and maintain the platform'],
    billing: 'Setup fee, then monthly platform fee', leads: [1, 0, 2, 2],
  },
  {
    id: 'custom', name: 'Customised', tagline: 'The platform, shaped around your model.',
    bestFor: 'Teams with their own plans, rules or systems that the standard platform must connect to.',
    points: ['Custom membership plans, points rules and offer types', 'Integrations with your payments, CRM or customer login', 'A shared roadmap with fortnightly demos'],
    billing: 'Setup fee, monthly platform fee and project work', leads: [1, 0, 2, 1],
  },
  {
    id: 'bespoke', name: 'Fully bespoke', tagline: 'Your product, built on our foundations.',
    bestFor: 'Larger programmes that need their own features, experience and roadmap.',
    points: ['A dedicated team extends the platform for your market', 'Your product owner sets priorities, we deliver', 'Documentation and knowledge transfer in every sprint'],
    billing: 'Monthly, per team', leads: [1, 0, 2, 0],
  },
];

const platform = [
  { img: 'app-home.jpg', title: 'Location-aware home', text: 'Members see a greeting, search, categories and trending partners near them.', alt: 'Home screen of the member app showing categories such as healthcare, hotels and pet care' },
  { img: 'app-perks.jpg', title: 'Perks near you', text: 'Partner outlets with ratings, opening hours and distance, sorted by what is closest.', alt: 'Perks screen listing nearby partner outlets with ratings and distance' },
  { img: 'app-membership.jpg', title: 'Virtual membership card', text: 'Plan, expiry, QR code and card number in one place, plus lifetime spend and savings.', alt: 'Membership screen with a virtual card, plan and savings summary' },
  { img: 'app-rewards.jpg', title: 'Points and rewards', text: 'Points earned at each outlet, with a dated history members can filter.', alt: 'Rewards screen showing total points and a dated history of points earned' },
];

const surfaces = [
  { icon: Smartphone, title: 'Member app', text: 'iOS and Android apps for discovery, the virtual card, points and history.' },
  { icon: Store, title: 'Merchant portal', text: 'Partners manage their profile and offers, and verify a member by QR code or card number.' },
  { icon: LayoutDashboard, title: 'Admin console', text: 'You manage members, plans, partners, offers and points from one place.' },
  { icon: KeyRound, title: 'Public website', text: 'A branded site that explains plans, lists partners and links to both app stores.' },
];

const steps = [
  { title: 'Free consultation', text: 'A 30-minute call about your audience, partners and the model you want to run.', output: 'An honest first view' },
  { title: 'Configuration plan', text: 'We agree plans, points rules, categories, languages and the brand kit.', output: 'Scope, estimate and plan' },
  { title: 'Brand and build', text: 'We apply your brand, set up your environments and connect anything custom.', output: 'Your branded platform' },
  { title: 'Partners and publishing', text: 'You onboard partners; we submit the apps under your store accounts.', output: 'Apps approved in the stores' },
  { title: 'Launch and support', text: 'Go-live support, monitoring and updates, then a roadmap for what comes next.', output: 'Live programme and support' },
];

/* CONFIRM: typical timings must match what the delivery team can commit to. */
const week = [
  { day: 'Wk 1', items: ['Kick-off', 'Brand kit'] },
  { day: 'Wk 2', items: ['Configuration', 'Plans and points rules'] },
  { day: 'Wk 3', items: ['Branded build', 'Partner import'] },
  { day: 'Wk 4', items: ['Testing', 'Store submission'] },
  { day: 'Wk 5', items: ['Go-live', 'Launch support'] },
];

const governance = [
  { title: 'Members and plans', text: 'Create free trials, monthly and yearly plans, and see who is active, expiring or renewing.' },
  { title: 'Partners and offers', text: 'Approve partners, set categories and manage discounts and reward coupons without a developer.' },
  { title: 'Points and rewards', text: 'Set how points are earned, show leaderboards and keep a dated history for every member.' },
  { title: 'Transactions and savings', text: 'Every purchase is logged with outlet, amount, date and status, with running savings totals.' },
];

/* CONFIRM: these are commitments Bizhawkz must be able to meet contractually. */
const clauses = [
  { title: 'Your brand, everywhere', text: 'Your name, logo and colours on the apps, portal and website. No third-party branding.' },
  { title: 'Your store accounts', text: 'Apps are published under your own App Store and Google Play accounts.' },
  { title: 'Your data', text: 'Member, partner and transaction data belongs to you and can be exported at any time.' },
  { title: 'Data protection', text: 'We act as your data processor under a written agreement and handle personal data only as you instruct.' },
  { title: 'Secure hosting', text: 'Separate environments, encrypted connections, named logins and regular backups.' },
  { title: 'Licence and exit', text: 'Clear licence terms and a handover plan, so you are never locked in.' },
];

const faqs = [
  { q: 'What does white-label mean here?', a: 'You launch the platform as your own product. Members see your name, logo and colours, and the apps appear in the stores under your account. Bizhawkz stays in the background.' },
  { q: 'How quickly can we launch?', a: 'The ready-to-launch package is configured rather than built from scratch, so most of the time goes on your brand, plans and partner onboarding. We give a firm timeline after the consultation.' },
  { q: 'Can we change plans, points rules and categories?', a: 'Yes. Free trials, monthly and yearly plans, points rules and partner categories are configurable. Anything beyond that can be added in the customised or bespoke packages.' },
  { q: 'Who owns the member and partner data?', a: 'You do. We process it on your instructions under a data processing agreement, and you can export it at any time.' },
  { q: 'Can it connect to our payments, CRM or login?', a: 'Yes. In the customised package we integrate with the systems you already use, so members sign in and pay the way they do today.' },
  { q: 'Who supports the platform after launch?', a: 'We host, monitor and update the platform and provide support. You can add a roadmap of new features whenever you are ready.' },
];

const stats = [
  { value: '10+', label: 'Partner categories, from healthcare to restaurants' },
  { value: '3', label: 'Membership tiers: trial, monthly and yearly' },
  { value: 'iOS + Android', label: 'Live on the App Store and Google Play' },
  { value: '4.3★', label: 'Rating on the App Store' },
];

/* ---------------------------------------------------------------------------
   Package switcher
   --------------------------------------------------------------------------- */
function ModelSwitcher() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = models[active];
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (active + (e.key === 'ArrowRight' ? 1 : models.length - 1)) % models.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <div className="uk-switcher">
    <div className="uk-switch" role="tablist" aria-label="Packages" onKeyDown={onKey}>
      {models.map((x, i) => <button key={x.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab" id={`rw-tab-${x.id}`} aria-selected={active === i} aria-controls="rw-model-panel" tabIndex={active === i ? 0 : -1} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>
        {x.name}{x.id === 'launch' && <span className="uk-switch-tag">Fastest to market</span>}
      </button>)}
    </div>
    <div className="uk-model-panel" id="rw-model-panel" role="tabpanel" aria-labelledby={`rw-tab-${m.id}`}>
      <div className="uk-model-copy" key={m.id}>
        <h3>{m.tagline}</h3>
        <p className="uk-model-best">Best for {m.bestFor.charAt(0).toLowerCase() + m.bestFor.slice(1)}</p>
        <ul>{m.points.map(pt => <li key={pt}><Check size={17} aria-hidden="true" />{pt}</li>)}</ul>
        <p className="uk-model-billing">Commercials: <strong>{m.billing}</strong></p>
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
export default function RewardsPortal() {
  return <>
    {/* Hero */}
    <section className="home-hero uk-hero rw-hero">
      <Container>
        <div className="uk-hero-grid">
          <Reveal>
            <div className="hero-kicker"><span className="status-dot" />White-label rewards platform</div>
            <h1>Rewards, discounts &amp; more. Portal and app, under your brand<span className="accent">.</span></h1>
            <p className="hero-lead">A ready-built member app, merchant portal and admin console. We set it up with your name, colours and partners, publish it to the app stores and keep it running.</p>
            <div className="hero-actions">
              <Button to="/contact">Book a live demo</Button>
              <a className="button button-outline" href="#rw-platform" onClick={e => scrollToId(e, 'rw-platform')}>See the platform<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <ul className="uk-hero-proof">
              <li><Smartphone size={17} aria-hidden="true" />iOS, Android and web</li>
              <li><ShieldCheck size={17} aria-hidden="true" />Your brand, your data</li>
            </ul>
          </Reveal>
          <Reveal className="uk-hero-visual rw-hero-visual">
            <div className="rw-phones">
              <img className="rw-phone" src={shot('app-home.jpg')} alt="Member app home screen with partner categories" fetchPriority="high" />
              <img className="rw-phone is-second" src={shot('app-membership.jpg')} alt="Member app virtual membership card and savings summary" />
            </div>
            <BrandPreview />
          </Reveal>
        </div>
        <div className="hero-bottom"><a href="#rw-who" className="scroll-cue" onClick={e => scrollToId(e, 'rw-who')}>Who it is for<ArrowDown size={16} /></a></div>
      </Container>
    </section>

    {/* Categories */}
    <section className="uk-tools" aria-labelledby="rw-tools-title">
      <Container>
        <p id="rw-tools-title">Partner categories members can save in, out of the box</p>
        <ul>{categories.map(t => <li key={t.name}><t.Icon aria-hidden="true" /><span>{t.name}</span></li>)}</ul>
      </Container>
    </section>

    {/* Who it is for */}
    <section id="rw-who" className="section">
      <Container>
        <div className="split-editorial uk-split">
          <Reveal>
            <p className="eyebrow">Who it is for</p>
            <h2>Launch a rewards programme without building one.</h2>
            <p>If you have an audience and want to give them real, everyday savings, this is the fastest way to put a branded product in their pocket.</p>
            <div className="uk-audiences">
              {audiences.map(a => <div key={a.title} className="uk-audience"><span className="uk-audience-icon"><a.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div><h3>{a.title}</h3><p>{a.text}</p></div></div>)}
            </div>
          </Reveal>
          <Reveal className="uk-photo-stack">
            <div className="uk-image-card rw-shot-card"><img src={shot('app-perks.jpg')} alt="Perks screen listing nearby partner outlets with ratings and distance" loading="lazy" /></div>
            <div className="uk-photo-note"><Users size={18} aria-hidden="true" /><span><strong>Live in the stores</strong> and used by real members</span></div>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Problems */}
    <section className="section section-border">
      <Container>
        <SectionHeading eyebrow="What it solves" title={<>Start with the goal,<br />not the technology.</>} description="The problems organisations bring to us before they launch a rewards and discounts programme." />
        <div className="uk-problems">
          {problems.map(p => <Link key={p.problem} to={`/services/${p.service}`} className="uk-problem">
            <span className="uk-problem-top"><span className="uk-problem-icon"><p.icon size={22} strokeWidth={1.7} aria-hidden="true" /></span><span className="uk-problem-go" aria-hidden="true"><ArrowUpRight size={18} /></span></span>
            <h3>{p.problem}</h3>
            <span className="uk-problem-link">{p.label}</span>
          </Link>)}
        </div>
      </Container>
    </section>

    {/* Platform */}
    <section id="rw-platform" className="section">
      <Container>
        <SectionHeading eyebrow="Inside the platform" title={<>Find it, show it,<br />save.</>} description="Every screen answers one question a member has: where can I save, how much have I saved and what have I earned. Names, logos and details in these images are placeholders." />
        <div className="rw-gallery">
          {platform.map(p => <Reveal key={p.title} className="rw-gallery-item">
            <img className="rw-phone" src={shot(p.img)} alt={p.alt} loading="lazy" />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>)}
        </div>
        <ul className="rw-surfaces">
          {surfaces.map(s => <li key={s.title}><span className="uk-audience-icon"><s.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
        </ul>
      </Container>
    </section>

    {/* Packages */}
    <section className="section section-border uk-models-section">
      <Container>
        <SectionHeading eyebrow="How we work together" title={<>Three ways to<br />make it yours.</>} description="Start with the ready-to-launch platform and grow into customisation, or go straight to a bespoke build. You can move between packages as the programme grows." />
        <ModelSwitcher />

        <div className="split-editorial uk-split uk-inhouse">
          <Reveal className="uk-venn">
            <svg viewBox="0 0 520 360" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="rwVennA" x1="0" x2="1"><stop offset="0" stopColor="#00a9e6" stopOpacity=".18" /><stop offset="1" stopColor="#00a9e6" stopOpacity=".08" /></linearGradient>
                <linearGradient id="rwVennB" x1="0" x2="1"><stop offset="0" stopColor="#d770ff" stopOpacity=".08" /><stop offset="1" stopColor="#5754ff" stopOpacity=".18" /></linearGradient>
              </defs>
              <circle cx="185" cy="180" r="150" fill="url(#rwVennA)" stroke="#00a9e6" strokeOpacity=".45" />
              <circle cx="335" cy="180" r="150" fill="url(#rwVennB)" stroke="#5754ff" strokeOpacity=".45" />
            </svg>
            <div className="uk-venn-label is-left"><strong>Members</strong><span>Save money</span><span>Earn points</span><span>One virtual card</span></div>
            <div className="uk-venn-label is-mid"><strong>Your brand</strong><span>Plans</span><span>Offers</span><span>Points</span></div>
            <div className="uk-venn-label is-right"><strong>Partners</strong><span>New customers</span><span>Repeat visits</span><span>Fast verification</span></div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">A programme everyone wins from</p>
            <h2>Members save. Partners grow. You build the relationship.</h2>
            <p>Your brand sits in the middle of a simple loop that keeps members coming back and partners staying on.</p>
            <ul className="uk-checks">{['Members discover a nearby partner, show their card, save money and earn points.', 'Partners gain visibility and repeat customers without running their own scheme.', 'You earn through membership plans and partner relationships, and own the customer data.'].map(s => <li key={s}><Check size={18} aria-hidden="true" />{s}</li>)}</ul>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Launch process */}
    <section className="section section-border">
      <Container>
        <SectionHeading eyebrow="Launch model" title={<>From first call<br />to live programme.</>} description="A clear path with a visible output at every step, so you always know what you are paying for." />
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

    {/* Admin and timeline */}
    <section className="section">
      <Container>
        <div className="split-editorial uk-split uk-governance">
          <Reveal className="uk-week-visual">
            <div className="uk-image-card uk-image-tall"><img src={img('workshop.jpg')} alt="A team planning a product launch around a table" loading="lazy" /></div>
            <div className="uk-week" aria-label="A typical launch timeline">
              <strong>A typical launch</strong>
              {week.map(d => <div key={d.day} className="uk-week-row"><span className="uk-week-day">{d.day}</span><div>{d.items.map(it => <span key={it} className={`uk-week-chip${it === 'Go-live' ? ' is-demo' : it === 'Store submission' ? ' is-report' : ''}`}>{it}</span>)}</div></div>)}
            </div>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Admin console</p>
            <h2>Run the whole programme from one place.</h2>
            <p>Your team manages members, partners and rewards without waiting for a developer.</p>
            <dl className="uk-gov-list">
              {governance.map(g => <div key={g.title}><dt>{g.title}</dt><dd>{g.text}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Ownership and security */}
    <section className="uk-security" style={{ ['--uk-security-img' as string]: `url("${img('security.jpg')}")` }}>
      <Container>
        <div className="uk-security-grid">
          <Reveal className="uk-security-head">
            <p className="eyebrow">Ownership, security and data</p>
            <h2>Your brand, your members, your control.</h2>
            <p>A white-label product should feel like yours from the first tap. These protections are written into every agreement, not promised in a sales call.</p>
            <div className="uk-security-seals" aria-label="Documents you sign with us">
              {['NDA', 'Licence agreement', 'Data processing agreement'].map(s => <span key={s}><FileCheck2 size={16} aria-hidden="true" />{s}</span>)}
            </div>
          </Reveal>
          <Reveal className="uk-contract">
            <div className="uk-contract-head"><span className="uk-contract-mark" aria-hidden="true" /><div><strong>Your platform agreement</strong><span>Included as standard</span></div></div>
            <ol>{clauses.map(c => <li key={c.title}><Check size={16} aria-hidden="true" /><div><strong>{c.title}</strong><span>{c.text}</span></div></li>)}</ol>
          </Reveal>
        </div>
      </Container>
    </section>

    {/* Proof */}
    <section className="section">
      <Container>
        <SectionHeading eyebrow="Proven in the market" title={<>Already live,<br />already used.</>} description="The platform runs today as a live membership programme on the App Store and Google Play. White-label launches start from that proven foundation." />
        <ul className="rw-stats">
          {stats.map(s => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
        </ul>
      </Container>
    </section>

    {/* FAQ */}
    <section className="section section-border">
      <Container>
        <div className="uk-faq-layout">
          <Reveal><p className="eyebrow">Questions</p><h2>What teams ask us first.</h2><p>Something else on your mind? Ask it in your consultation.</p><TextLink to="/contact">Ask us a question</TextLink></Reveal>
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
            <p className="eyebrow"><span className="status-dot" />Free live demo</p>
            <h2>See it running, then make it yours.</h2>
            <p>Book a free 30-minute call. We walk through the app, portal and admin console, and map it to your audience.</p>
            {/* CONFIRM: the follow-up promise below. */}
            <ul>
              {['A live walkthrough of the member app, merchant portal and admin console', 'A recommended package and a rough budget range', 'A written summary of next steps within three working days'].map(s => <li key={s}><Check size={17} aria-hidden="true" />{s}</li>)}
            </ul>
            <div className="hero-actions"><Button to="/contact">Book your demo</Button><Button to="/approach" secondary>How we work</Button></div>
            <p className="uk-consult-note">No obligation. We are happy to sign your NDA before the call.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  </>;
}
