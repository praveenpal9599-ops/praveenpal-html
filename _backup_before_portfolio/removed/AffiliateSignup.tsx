import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Container, SectionHeading } from '../components/Primitives';

/** Signup form hosted on bizhawkz.com, embedded in the new site's layout. */
const SIGNUP_FORM_URL = 'https://bizhawkz.com/affiliatenew/affiliate-signup.php';

export default function AffiliateSignup() {
  return (
    <section className="section aff-signup">
      <Container>
        <Link to="/affiliate-program" className="cs-back"><ArrowLeft size={16} aria-hidden="true"/>Affiliate Program</Link>
        <SectionHeading
          eyebrow="Become an affiliate"
          title="Create your affiliate account.."
          description="It takes about three minutes. Once you sign up, your affiliate manager will be in touch with your unique link and everything you need to start earning."
        />
        <div className="aff-signup-frame">
          <iframe src={SIGNUP_FORM_URL} title="Bizhawkz affiliate signup form" referrerPolicy="strict-origin-when-cross-origin"/>
        </div>
        <p className="aff-signup-note">
          Prefer to talk to us first? <Link to="/contact">Get a demo<ArrowUpRight size={15} aria-hidden="true"/></Link>
        </p>
      </Container>
    </section>
  );
}
