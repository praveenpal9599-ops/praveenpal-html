import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { projects } from '../data/site';
import { normalizePath, siteBase } from '../lib/runtime';
import { roles } from '../data/roles';
export const siteOrigin = import.meta.env.VITE_SITE_URL || 'https://www.praveenpal.in';
const NAME = 'Praveen Pal';
const KEYWORDS = 'Praveen Pal, Praveen Kumar Pal, Senior Product Designer, Senior UI/UX Designer, Senior UI Designer, Senior UX Designer, Graphic Designer, Lead UI/UX Designer, Product Designer Gurugram, UX Designer India, Design Systems, User Research, Figma, AI Design Workflows, UI/UX Portfolio';
const pages: Record<string, [string, string]> = {
  ...Object.fromEntries(roles.map(r => [r.path, [r.seoTitle, r.seoDescription] as [string, string]])),
  '/work': [`Work | ${NAME}`, 'Selected UI/UX case studies by Praveen Pal: mobile apps, portals and websites across loyalty, e-commerce, education, healthcare and travel.'],
  '/experience': [`Experience | ${NAME}`, 'Eight years of UI/UX experience: Lead UI/UX Designer at IntelyLabs, UI/UX Designer at Bizhawkz and Web Designer at WonderMouse.'],
  '/about': [`About | ${NAME}`, 'About Praveen Pal: design strategist, mentor and accessibility advocate with 15+ research studies, 80+ component design systems and AI-assisted workflows.'],
  '/contact': [`Contact | ${NAME}`, 'Get in touch with Praveen Pal for senior and lead UI/UX roles, freelance product design and design consultation.'],
};
export function getMetadata(rawPath: string) {
  const path = normalizePath(rawPath); const p = projects.find(p => path === `/work/${p.slug}`);
  const pair = p ? [`${p.name} — Case Study | ${NAME}`, p.description] : pages[path] ?? [`Page Not Found | ${NAME}`, 'This page could not be found. Explore the work and experience of Praveen Pal.'];
  return { title: pair[0], description: pair[1], keywords: KEYWORDS, canonical: siteOrigin.replace(/\/$/, '') + siteBase.replace(/\/$/, '') + path, noindex: !p && !pages[path] };
}
export default function SEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = getMetadata(pathname); document.title = m.title;
    function meta(name: string, value: string, property = false) { const attr = property ? 'property' : 'name'; let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`); if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.append(el); } el.content = value; }
    meta('description', m.description); meta('keywords', m.keywords);
    meta('og:title', m.title, true); meta('og:description', m.description, true); meta('og:url', m.canonical, true); meta('og:type', 'website', true); meta('og:site_name', NAME, true); meta('og:image', new URL('/images/praveen-pal.webp', siteOrigin).href, true);
    meta('twitter:card', 'summary_large_image'); meta('robots', m.noindex ? 'noindex,follow' : 'index,follow');
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]'); if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); } link.href = m.canonical;
  }, [pathname]);
  return null;
}
