import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { normalizePath } from '../lib/runtime';

/**
 * One homepage, several job designations. `/` is the primary Product Designer page;
 * each other path shows the same homepage with its own title, intro, CV and SEO.
 */
export type Role = {
  id: string;
  path: string;
  title: string;          // e.g. "Senior Product Designer"
  short: string;          // used in sentences: "senior product design roles"
  heroPre: string;        // first line of the hero designation
  heroAccent: string;     // gradient words
  heroPost: string;       // words after the gradient
  intro: string;          // hero paragraph
  cv: string;             // file in /public
  seoTitle: string;
  seoDescription: string;
};

export const roles: Role[] = [
  {
    id: 'product', path: '/', title: 'Senior Product Designer', short: 'product design',
    heroPre: 'Senior Product Designer &', heroAccent: 'AI Product', heroPost: 'Design Lead',
    intro: 'I turn business goals and user needs into products people use every day — from discovery and MVP to launch, built on scalable design systems.',
    cv: '/cv/Praveen-Pal-Senior-Product-Designer-CV.docx',
    seoTitle: 'Praveen Pal — Senior Product Designer',
    seoDescription: 'Portfolio of Praveen Pal, a Senior Product Designer in Gurugram with 8+ years designing and shipping AI, SaaS, healthcare, fintech and e-commerce products.',
  },
  {
    id: 'ui-ux', path: '/ui_ux_designer', title: 'Senior UI/UX Designer', short: 'UI/UX design',
    heroPre: 'Senior UI/UX Designer &', heroAccent: 'Design Systems', heroPost: 'Lead',
    intro: 'I design clean, research-led interfaces for web, mobile and TV — from user flows and wireframes to pixel-perfect UI, built on scalable design systems.',
    cv: '/cv/Praveen-Pal-Senior-UI-UX-Designer-CV.docx',
    seoTitle: 'Praveen Pal — Senior UI/UX Designer',
    seoDescription: 'Portfolio of Praveen Pal, a Senior UI/UX Designer in Gurugram with 8+ years designing web, mobile and TV products, design systems and AI-driven workflows.',
  },
  {
    id: 'ui', path: '/ui_designer', title: 'Senior UI Designer', short: 'UI design',
    heroPre: 'Senior UI Designer &', heroAccent: 'Visual Design', heroPost: 'Lead',
    intro: 'I craft clean, polished interfaces for web, mobile and TV — with strong typography, thoughtful motion and design systems that scale.',
    cv: '/cv/Praveen-Pal-Senior-UI-Designer-CV.docx',
    seoTitle: 'Praveen Pal — Senior UI Designer',
    seoDescription: 'Portfolio of Praveen Pal, a Senior User Interface Designer in Gurugram: visual design, design systems, motion and pixel-perfect UI for web, mobile and TV.',
  },
  {
    id: 'ux', path: '/ux_designer', title: 'Senior UX Designer', short: 'UX design',
    heroPre: 'Senior UX Designer &', heroAccent: 'User Research', heroPost: 'Lead',
    intro: 'I make complex products simple to use — through user research, clear information architecture and tested flows that lift engagement.',
    cv: '/cv/Praveen-Pal-Senior-UX-Designer-CV.docx',
    seoTitle: 'Praveen Pal — Senior UX Designer',
    seoDescription: 'Portfolio of Praveen Pal, a Senior User Experience Designer in Gurugram: user research, information architecture, usability testing and accessible product design.',
  },
  {
    id: 'graphic', path: '/graphic_designer', title: 'Senior Graphic Designer', short: 'graphic and visual design',
    heroPre: 'Senior Graphic &', heroAccent: 'Visual', heroPost: 'Designer',
    intro: 'I create brand identities, logos, marketing creatives and digital visuals that look sharp and stay consistent across print, web and social.',
    cv: '/cv/Praveen-Pal-Senior-Graphic-Designer-CV.pdf',
    seoTitle: 'Praveen Pal — Senior Graphic Designer',
    seoDescription: 'Portfolio of Praveen Pal, a Senior Graphic Designer in Gurugram: brand identities, logos, marketing creatives, brochures and digital visuals.',
  },
];

export const defaultRole = roles[0];
export const roleByPath = (path: string) => roles.find(r => r.path === normalizePath(path));

const KEY = 'pp-role';
/**
 * The designation for the current visit: the role page the visitor is on, or the last
 * role page they opened in this tab (so the header stays consistent across Work, About…).
 */
export function useRole(): Role {
  const { pathname } = useLocation();
  const onPage = roleByPath(pathname);
  const [remembered, setRemembered] = useState<Role | undefined>(undefined);
  useEffect(() => {
    try {
      if (onPage) { sessionStorage.setItem(KEY, onPage.id); setRemembered(onPage); }
      else { const id = sessionStorage.getItem(KEY); setRemembered(roles.find(r => r.id === id)); }
    } catch { /* storage unavailable */ }
  }, [onPage]);
  return onPage ?? remembered ?? defaultRole;
}
