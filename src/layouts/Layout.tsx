import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { scrollToId } from '../lib/runtime';
export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation(); const main = useRef<HTMLElement>(null); const first = useRef(true);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); if (!first.current) main.current?.focus({ preventScroll: true }); first.current = false; }, [pathname]);
  return <><SEO /><a className="skip-link" href="#main" onClick={e => scrollToId(e, 'main')}>Skip to main content</a><Header /><main id="main" tabIndex={-1} ref={main}>{children}</main><Footer /></>;
}
