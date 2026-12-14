import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './layouts/Layout';
import { PageTransition } from './components/Primitives';
import Home from './pages/Home';
import { roles } from './data/roles';
const Work = lazy(() => import('./pages/Work'));
const Experience = lazy(() => import('./pages/Experience'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Old agency URLs that now point to the closest portfolio page. */
const redirects: [string, string][] = [
  ['/what-we-solve', '/'], ['/approach', '/about'], ['/how-we-work', '/about'], ['/services', '/work'], ['/services/*', '/work'],
  ['/case-studies', '/work'], ['/affiliate-program', '/'], ['/affiliate-signup', '/'], ['/software-development-company-uk-europe', '/'],
  ['/performance-marketing-agency-uk-europe', '/'], ['/rewards-discounts-portal-and-app', '/'], ['/privacy', '/'], ['/terms', '/'], ['/cookies', '/'], ['/resume', '/experience'],
];

export default function App() {
  const { pathname } = useLocation();
  return <MotionConfig reducedMotion="user"><Layout><Suspense fallback={<div className="page-loading" role="status"><span className="status-dot" />Loading…</div>}><PageTransition key={pathname}><Routes>
    {roles.map(r => <Route key={r.path} path={r.path} element={<Home />} />)}
    <Route path="/work" element={<Work />} />
    <Route path="/work/:slug" element={<ProjectDetail />} />
    <Route path="/experience" element={<Experience />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    {redirects.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
    <Route path="*" element={<NotFound />} />
  </Routes></PageTransition></Suspense></Layout></MotionConfig>;
}
