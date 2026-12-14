import type { ComponentType, CSSProperties, SVGProps } from 'react';
import {
  SiReact, SiTypescript, SiNodedotjs, SiPython, SiDotnet, SiNextdotjs, SiPhp, SiLaravel, SiTailwindcss, SiFlutter,
  SiGooglecloud, SiPostgresql, SiMysql, SiMongodb, SiDocker, SiKubernetes,
  SiShopify, SiWordpress, SiFigma, SiSketch, SiDavinciresolve,
  SiClaude, SiGooglegemini, SiCursor, SiPerplexity, SiMeta, SiHuggingface, SiLangchain, SiDeepseek, SiElevenlabs,
} from 'react-icons/si';
import {
  SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiYoast, SiHubspot, SiMailchimp,
  SiFacebook, SiInstagram, SiYoutube, SiX, SiHootsuite, SiLooker, SiHotjar,
} from 'react-icons/si';
import {
  TbBrandAws, TbBrandOpenai, TbBrandAdobe, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator, TbBrandAdobeXd,
  TbBrandAdobePremiere, TbBrandAdobeAfterEffect,
} from 'react-icons/tb';
import { VscAzure } from 'react-icons/vsc';
import { TbBrandLinkedin } from 'react-icons/tb';
import { Reveal } from './Primitives';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; color?: string }>;
type Tech = { name: string; icon: Icon; color: string };

/** Power BI isn't in the bundled icon sets, so it's drawn inline. */
const PowerBiIcon: Icon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="12" width="5" height="10" rx="1.2" fill="#F2C811" />
    <rect x="9.5" y="7" width="5" height="15" rx="1.2" fill="#E8B500" />
    <rect x="16" y="2" width="5" height="20" rx="1.2" fill="#C99A00" />
  </svg>
);

const groups: { label: string; items: Tech[] }[] = [
  { label: 'Engineering', items: [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: '.NET', icon: SiDotnet, color: '#512BD4' },
    { name: 'PHP', icon: SiPhp, color: '#777BB4' },
    { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
    { name: 'React Native', icon: SiReact, color: '#61DAFB' },
    { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  ] },
  { label: 'AI tools', items: [
    { name: 'Claude', icon: SiClaude, color: '#D97757' },
    { name: 'OpenAI', icon: TbBrandOpenai, color: '#000000' },
    { name: 'Codex', icon: TbBrandOpenai, color: '#10A37F' },
    { name: 'Gemini', icon: SiGooglegemini, color: '#8E75B2' },
    { name: 'Cursor', icon: SiCursor, color: '#000000' },
    { name: 'Perplexity', icon: SiPerplexity, color: '#1FB8CD' },
    { name: 'Llama', icon: SiMeta, color: '#0467DF' },
    { name: 'DeepSeek', icon: SiDeepseek, color: '#4D6BFE' },
    { name: 'Hugging Face', icon: SiHuggingface, color: '#FFB000' },
    { name: 'LangChain', icon: SiLangchain, color: '#1C3C3C' },
    { name: 'ElevenLabs', icon: SiElevenlabs, color: '#000000' },
  ] },
  { label: 'Cloud & data', items: [
    { name: 'AWS', icon: TbBrandAws, color: '#FF9900' },
    { name: 'Azure', icon: VscAzure, color: '#0078D4' },
    { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Power BI', icon: PowerBiIcon, color: '#F2C811' },
    { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
  ] },
  { label: 'Marketing', items: [
    { name: 'Google Ads', icon: SiGoogleads, color: '#4285F4' },
    { name: 'Meta Ads', icon: SiMeta, color: '#0467DF' },
    { name: 'Google Analytics', icon: SiGoogleanalytics, color: '#E37400' },
    { name: 'Search Console', icon: SiGooglesearchconsole, color: '#458CF5' },
    { name: 'Tag Manager', icon: SiGoogletagmanager, color: '#246FDB' },
    { name: 'Looker Studio', icon: SiLooker, color: '#4285F4' },
    { name: 'Semrush', icon: SiSemrush, color: '#FF642D' },
    { name: 'Yoast SEO', icon: SiYoast, color: '#A61E69' },
    { name: 'HubSpot', icon: SiHubspot, color: '#FF7A59' },
    { name: 'Mailchimp', icon: SiMailchimp, color: '#241C15' },
    { name: 'Hotjar', icon: SiHotjar, color: '#FF3C00' },
    { name: 'Hootsuite', icon: SiHootsuite, color: '#143059' },
    { name: 'LinkedIn', icon: TbBrandLinkedin, color: '#0A66C2' },
    { name: 'Facebook', icon: SiFacebook, color: '#0866FF' },
    { name: 'Instagram', icon: SiInstagram, color: '#E4405F' },
    { name: 'YouTube', icon: SiYoutube, color: '#FF0000' },
    { name: 'X', icon: SiX, color: '#000000' },
  ] },
  { label: 'Commerce & CMS', items: [
    { name: 'Shopify', icon: SiShopify, color: '#7AB55C' },
    { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
  ] },
  { label: 'Design & creative', items: [
    { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
    { name: 'Sketch', icon: SiSketch, color: '#F7B500' },
    { name: 'Adobe Creative Cloud', icon: TbBrandAdobe, color: '#FA0F00' },
    { name: 'Photoshop', icon: TbBrandAdobePhotoshop, color: '#31A8FF' },
    { name: 'Illustrator', icon: TbBrandAdobeIllustrator, color: '#FF9A00' },
    { name: 'Adobe XD', icon: TbBrandAdobeXd, color: '#FF61F6' },
  ] },
  { label: 'Video editing', items: [
    { name: 'Premiere Pro', icon: TbBrandAdobePremiere, color: '#6F5BFF' },
    { name: 'After Effects', icon: TbBrandAdobeAfterEffect, color: '#9A6BFF' },
    { name: 'DaVinci Resolve', icon: SiDavinciresolve, color: '#233A51' },
  ] },
];

/** Pass `only` (group labels, in display order) to show a subset, e.g. on a service page. */
export function TechStack({ only }: { only?: string[] } = {}) {
  const shown = only
    ? only.map(label => groups.find(g => g.label === label)).filter((g): g is (typeof groups)[number] => Boolean(g))
    : groups;
  return (
    <div className="tech-groups">
      {shown.map(group => (
        <Reveal key={group.label} className="tech-group">
          <p className="eyebrow">{group.label}</p>
          <div className="technology-list">
            {group.items.map(({ name, icon: Icon, color }) => (
              <span key={name} className="tech-chip" style={{ '--brand': color } as CSSProperties}>
                <Icon size={22} color={color} aria-hidden="true" />
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
