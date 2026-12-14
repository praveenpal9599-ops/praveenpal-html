import { BarChart3, GraduationCap, Handshake, Link2, Tablet, Users, Wallet } from 'lucide-react';
import { Button, Container, HeroSection, Reveal, SectionHeading } from '../components/Primitives';

/* Content carried over from the original bizhawkz.com/affiliate-program page, presented in the new site's UI. */

/** Every “Become an affiliate” button opens the signup form in a new tab (Button/TextLink treat full URLs as external links). */
const SIGNUP = 'https://bizhawkz.com/affiliatenew/affiliate-signup.php';

const highlights = [
  { value: '$50–$120', label: 'Monthly earnings on qualifying sales made through your link' },
  { value: '3 min', label: 'To enrol in the programme' },
  { value: '15', label: 'New clients in 3 months earns you a new iPad' },
  { value: '0', label: 'Selling, invoicing or collections for you to handle' },
];

const benefits = [
  { icon: Wallet, title: 'Earn every month.', description: 'Earn $50–$120 per month on qualifying sales made through your affiliate link, with real-time reporting and monitoring.' },
  { icon: Users, title: 'A team behind you.', description: 'Get advice from our marketing and success team whenever you need it, at an affordable price.' },
  { icon: GraduationCap, title: 'Tools and training.', description: 'Use our media centre of ready-to-share materials, plus free training on how to boost your sales.' },
  { icon: Handshake, title: 'We do the heavy lifting.', description: 'We handle tracking, sales, fund collection, delivery and commission payments. You simply place your link on your site or in your newsletter.' },
];

const steps = [
  { title: 'Sign up in about three minutes.', description: 'Complete the short signup form. Enrolment takes around three minutes.', output: 'Quick enrolment' },
  { title: 'Get your partner kit.', description: 'We email you access to our affiliate partner resource centre, with marketing tools and your unique link for your website, email signature or newsletter.', output: 'Your unique affiliate link' },
  { title: 'Share and earn.', description: 'Your affiliate manager gets in touch with everything you need. Share your link with colleagues and contacts who need help with their business, and we take it from there.', output: 'Monthly commission' },
];

export default function AffiliateProgram() {
  return <>
    <HeroSection
      eyebrow="About / Affiliate Program"
      title={<>Refer a business. Earn every month.</>}
      description="Join the Bizhawkz Affiliate Program and earn $50–$120 a month by introducing colleagues and contacts who need help growing their business. We handle the rest."
      secondary={{ to: SIGNUP, label: 'Become an affiliate' }}
    />

    <section className="section">
      <Container>
        <div className="cs-stats aff-highlights">
          {highlights.map(h => <Reveal key={h.label}><strong>{h.value}</strong><span>{h.label}</span></Reveal>)}
        </div>
      </Container>
    </section>

    <section className="section section-border">
      <Container>
        <Reveal className="aff-bonus">
          <div className="aff-bonus-icon" aria-hidden="true"><Tablet size={44} strokeWidth={1.4}/></div>
          <div>
            <p className="eyebrow">Special bonus</p>
            <h2>Enrol 15 new clients in 3 months and get a brand-new iPad.</h2>
            <p>A thank-you for affiliates who go further, on top of your monthly earnings.</p>
          </div>
          <Button to={SIGNUP} >Become an affiliate</Button>
        </Reveal>
      </Container>
    </section>

    <section className="section">
      <Container>
        <SectionHeading eyebrow="Why join" title="Everything you need to earn." description="A simple programme with real support, so you can focus on recommending us to the people you know."/>
        <div className="aff-benefits">
          {benefits.map((b, i) => <Reveal key={b.title} className="aff-benefit">
            <span className="aff-benefit-icon" aria-hidden="true"><b.icon size={22}/></span>
            <span className="eyebrow">0{i + 1}</span>
            <h3>{b.title}</h3>
            <p>{b.description}</p>
          </Reveal>)}
        </div>
      </Container>
    </section>

    <section className="section section-border">
      <Container>
        <SectionHeading eyebrow="How to get started" title="Three steps to your first referral." description="No technical setup and nothing to sell. Share your link and we take care of the rest."/>
        <div className="timeline">
          {steps.map((s, i) => <Reveal className="timeline-row" key={s.title}>
            <span className="timeline-number">0{i + 1}</span>
            <h3>{s.title}</h3>
            <div><p>{s.description}</p><span className="timeline-output">{s.output}</span></div>
          </Reveal>)}
        </div>
      </Container>
    </section>

    <section className="section">
      <Container>
        <div className="aff-tracking">
          <Reveal className="aff-tracking-card"><BarChart3 size={22} aria-hidden="true"/><h3>Real-time reporting</h3><p>See referrals and qualifying sales as they happen.</p></Reveal>
          <Reveal className="aff-tracking-card"><Link2 size={22} aria-hidden="true"/><h3>One unique link</h3><p>Use it on your website, in your email signature or in your newsletter.</p></Reveal>
          <Reveal className="aff-tracking-card"><Handshake size={22} aria-hidden="true"/><h3>A dedicated manager</h3><p>Your affiliate manager sends the materials you need and answers your questions.</p></Reveal>
        </div>
      </Container>
    </section>

    <section className="cta-section">
      <Container>
        <Reveal>
          <p className="eyebrow"><span className="status-dot"/>Bizhawkz Affiliate Program</p>
          <h2>Ready to start earning?</h2>
          <p>Become an affiliate in minutes, or talk to us first if you would like a demo of what we offer your referrals.</p>
          <div className="aff-cta-actions">
            <Button to={SIGNUP}>Become an affiliate</Button>
            <Button to="/contact" secondary>Get a demo</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  </>;
}
