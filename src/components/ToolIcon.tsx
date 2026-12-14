import type { IconType } from 'react-icons';
import { SiBootstrap, SiClaude, SiCss, SiFigma, SiFramer, SiGoogle, SiHtml5, SiJavascript, SiReact, SiShopify, SiSketch, SiStackblitz, SiWebflow, SiWordpress } from 'react-icons/si';
import { TbBrandAdobeAfterEffect, TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandAdobeXd, TbBrandOpenai, TbFlask, TbPalette, TbSparkles } from 'react-icons/tb';
import { FaInvision } from 'react-icons/fa6';

/** Brand icon and colour for each tool name used in the Toolkit (names match data/profile.ts). */
const tools: Record<string, [IconType, string]> = {
  'Figma': [SiFigma, '#F24E1E'],
  'Figma AI': [SiFigma, '#A259FF'],
  'Framer': [SiFramer, '#0055FF'],
  'Adobe XD': [TbBrandAdobeXd, '#FF61F6'],
  'Sketch': [SiSketch, '#F7B500'],
  'InVision': [FaInvision, '#FF3366'],
  'Photoshop': [TbBrandAdobePhotoshop, '#31A8FF'],
  'Illustrator': [TbBrandAdobeIllustrator, '#FF9A00'],
  'After Effects': [TbBrandAdobeAfterEffect, '#9999FF'],
  'Canva AI': [TbPalette, '#00C4CC'],
  'Claude': [SiClaude, '#D97757'],
  'ChatGPT': [TbBrandOpenai, '#10A37F'],
  'Google Stitch': [SiGoogle, '#4285F4'],
  'Google Labs': [TbFlask, '#34A853'],
  'Emergent': [TbSparkles, '#7C5CFF'],
  'Bolt.new': [SiStackblitz, '#1389FD'],
  'Codex': [TbBrandOpenai, '#111827'],
  'React JS': [SiReact, '#149ECA'],
  'JavaScript': [SiJavascript, '#E8C400'],
  'HTML5': [SiHtml5, '#E34F26'],
  'CSS3': [SiCss, '#1572B6'],
  'Bootstrap': [SiBootstrap, '#7952B3'],
  'Webflow': [SiWebflow, '#146EF5'],
  'WordPress': [SiWordpress, '#21759B'],
  'Shopify': [SiShopify, '#7AB55C'],
};

export const toolColor = (name: string) => tools[name]?.[1] ?? '#7C5CFF';

export function ToolIcon({ name, size = 15, className = 'pf-tool-ico' }: { name: string; size?: number; className?: string }) {
  const entry = tools[name];
  if (!entry) return <span className={className} aria-hidden="true"><b>{name[0]}</b></span>;
  const [Icon, color] = entry;
  return <span className={className} aria-hidden="true" style={{ ['--tool' as string]: color }}><Icon size={size} color={color} /></span>;
}
