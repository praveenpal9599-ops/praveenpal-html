/** Everything personal on the portfolio lives here, so it can be updated without touching the layout. */

export const profile = {
  name: 'Praveen Pal',
  fullName: 'Praveen Kumar Pal',
  role: 'Senior Product Designer',
  headline: 'Lead UI/UX Designer at IntelyLabs Technologies',
  location: 'Gurugram, India',
  email: 'praveen.pal9599@gmail.com',
  phone: '+91 89207 50447',
  phoneHref: 'tel:+918920750447',
  website: 'www.praveenpal.in',
  photo: '/images/praveen-pal.webp',
  available: 'Open to senior & lead design roles',
  summary:
    'Senior Product Designer with 8+ years leading end-to-end design for 200+ web, mobile and TV products across retail, finance, logistics, real estate, TV/living room and edtech.',
  summaryLong: [
    'I’m a design strategist and team mentor who has run 15+ user research studies with 400+ participants, lifting user engagement by 30–42%. I build design systems that scale (80+ components) and cut handoff time by 45%.',
    'I was an early adopter of AI-driven design workflows using Figma AI, Google Stitch, Claude, Emergent, Google Labs and ChatGPT, which has cut my iteration cycles by 40%. Accessibility (WCAG 2.0/2.1 AA) is part of every project, not an afterthought.',
  ],
};

export const stats = [
  { value: 8, suffix: '+', label: 'Years designing products' },
  { value: 200, suffix: '+', label: 'Web & mobile projects' },
  { value: 400, suffix: '+', label: 'Research participants' },
  { value: 45, suffix: '%', label: 'Faster developer handoff' },
];

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  level: string;
  about: string;
  highlights: string[];
  projects: string[];
  tools: string[];
  accent: string;
};

export const experience: Experience[] = [
  {
    id: 'intelylabs',
    role: 'Lead UI/UX Designer',
    company: 'IntelyLabs Technologies',
    location: 'Gurugram, India',
    start: '2022-10',
    end: null,
    level: 'Lead',
    about: 'A Gurugram-based digital agency offering web design, branding, animation and social media to help businesses grow.',
    highlights: [
      'Lead responsive UI/UX for web, mobile and TV/living room apps, from wireframes, user flows and journey maps to interactive prototypes.',
      'Build high-fidelity mockups and scalable design systems in Figma, Figma AI, Adobe XD, Sketch and Photoshop, aligned with brand and product needs.',
      'Brought AI-assisted tools into the team’s workflow to speed up prototyping and cut manual effort and turnaround time.',
      'Run qualitative and quantitative research (interviews, surveys, usability tests) and turn the findings into design decisions.',
      'Use React JS, HTML5, CSS3, JavaScript, WordPress and Shopify skills to work closely with developers and get the build right.',
      'Mentor designers and hold every release to accessibility, usability and WCAG standards.',
    ],
    projects: ['Sunkind', 'IIAG Sitter Boss', 'Merrakii', 'Intex', 'IntelyLabs', 'IIAG Astrology', 'Intellymind'],
    tools: ['Claude', 'Codex', 'Bolt.new', 'Emergent', 'Google Stitch', 'ChatGPT', 'Google Labs', 'Figma AI'],
    accent: '#7c5cff',
  },
  {
    id: 'bizhawkz',
    role: 'UI/UX Designer',
    company: 'Bizhawkz IT Solutions Pvt Ltd.',
    location: 'Faridabad, India',
    start: '2021-02',
    end: '2022-10',
    level: 'Mid',
    about: 'A full-service digital company covering design, development, marketing, e-commerce and social media.',
    highlights: [
      'Owned the product experience end to end: personas, user scenarios, journeys, UX specs, wireframes, visual design, prototypes and typography.',
      'Designed dashboards, websites and mobile apps for retail, finance and logistics, increasing user engagement by 35%.',
      'Produced hoardings, brochures and responsive websites for real estate projects.',
    ],
    projects: ['Accliive', 'Benefittz', 'Spencer Seth', 'Royal Global', 'MLSS', 'Ride Sharing', 'Tax Client Hub', 'You-Me Global Education'],
    tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Sketch'],
    accent: '#00a9e6',
  },
  {
    id: 'wondermouse',
    role: 'Web Designer',
    company: 'WonderMouse Technologies Pvt Ltd.',
    location: 'Noida, India',
    start: '2018-06',
    end: '2021-02',
    level: 'Foundation',
    about: 'A Noida-based web agency offering complete IT solutions: web design, hosting, ads and more.',
    highlights: [
      'Designed and built responsive, adaptive websites in HTML5, CSS3 and JavaScript that work across browsers and devices.',
      'Created social media creatives, logos, branding, brochures, presentations and banners with a consistent brand voice.',
    ],
    projects: ['Hamptons', 'Ingenious Result', 'Briandai', 'Shipclues', 'DFD', 'Logos', 'Banners', 'Videos'],
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Photoshop', 'After Effects'],
    accent: '#ff8847',
  },
];

export const competencies = [
  'UI/UX Design', 'AI-Driven Design Workflows', 'Wireframing & Prototyping', 'Design Systems & Guidelines',
  'User Research & Usability Testing', 'Information Architecture', 'Interaction Design', 'A/B Testing & Experimentation',
  'Responsive & Adaptive Design', 'TV / Living Room Design', 'Accessibility (WCAG 2.0)', 'Cross-Browser Compatibility',
  'End-to-End Product Design', 'Design Mentorship & Leadership', 'Developer Handoff', 'Agile / Scrum Collaboration',
];

export const skillGroups = [
  { title: 'Design', blurb: 'From first wireframe to pixel-perfect UI and motion.', stat: { value: '80+', label: 'components in the design systems I build' }, items: ['Figma', 'Figma AI', 'Framer', 'Adobe XD', 'Sketch', 'InVision', 'Photoshop', 'Illustrator', 'After Effects', 'Canva AI'] },
  { title: 'AI workflow', blurb: 'AI tools that cut my iteration cycles by 40%.', stat: { value: '40%', label: 'shorter iteration cycles with AI workflows' }, items: ['Claude', 'ChatGPT', 'Google Stitch', 'Google Labs', 'Emergent', 'Bolt.new', 'Codex'] },
  { title: 'Front-end', blurb: 'Enough code to prototype, hand off and pair with developers.', stat: { value: '45%', label: 'less developer handoff time' }, items: ['React JS', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Webflow', 'WordPress', 'Shopify'] },
];

/** What each tool is used for, shown on the Toolkit tiles. */
export const toolUses: Record<string, string> = {
  'Figma': 'UI design, prototypes & design systems', 'Figma AI': 'Faster layouts, copy & variants', 'Framer': 'Interactive prototypes & live sites',
  'Adobe XD': 'Wireframes & clickable flows', 'Sketch': 'UI design & symbol libraries', 'InVision': 'Prototypes & stakeholder reviews',
  'Photoshop': 'Image editing & visual assets', 'Illustrator': 'Icons, logos & vector art', 'After Effects': 'Motion & micro-interactions', 'Canva AI': 'Quick social & marketing visuals',
  'Claude': 'UX writing, research synthesis & code', 'ChatGPT': 'Ideation, personas & UX copy', 'Google Stitch': 'AI-generated UI from prompts',
  'Google Labs': 'Experimental AI design tools', 'Emergent': 'AI-built working prototypes', 'Bolt.new': 'Prompt-to-app prototypes', 'Codex': 'AI coding for front-end builds',
  'React JS': 'Component-based front-ends', 'JavaScript': 'Interactions & logic', 'HTML5': 'Semantic, accessible markup', 'CSS3': 'Responsive layouts & animation',
  'Bootstrap': 'Rapid responsive grids', 'Webflow': 'No-code production websites', 'WordPress': 'Themes & CMS websites', 'Shopify': 'E-commerce storefronts',
};

export const process = [
  { step: '01', title: 'Discover', text: 'Interviews, surveys and data to understand the people and the business problem.' },
  { step: '02', title: 'Define', text: 'Personas, journeys and information architecture that make the problem clear.' },
  { step: '03', title: 'Design', text: 'Wireframes to high-fidelity UI on a design system that scales.' },
  { step: '04', title: 'Validate', text: 'Prototypes, usability tests and A/B tests before anything ships.' },
  { step: '05', title: 'Deliver', text: 'Clean handoff and close work with developers to get the build right.' },
];

export const education = [
  { degree: 'MCA', name: 'Master of Computer Applications', school: 'Maharshi Dayanand University', period: '2016 – 2018', start: 2016, end: 2018, level: 'Postgraduate', text: 'Advanced software development and systems thinking — the reason my designs are built to be built.' },
  { degree: 'BCA', name: 'Bachelor of Computer Applications', school: 'Maharshi Dayanand University', period: '2012 – 2015', start: 2012, end: 2015, level: 'Undergraduate', text: 'Foundations in programming, databases and web technologies.' },
];

export const strengths = [
  'Technical expertise', 'Creative & strategic thinking', 'Problem solving', 'Project & team management',
  'Innovation & design thinking', 'Continuous learning', 'Client relationships', 'Positive attitude & adaptability',
];

/** Projects (by slug from site.ts) shown on the homepage. */
export const featuredWork = ['green-vision-admin', 'lionheart', 'benefittz', 'royal-globall', 'you-me', 'tax-client-hub', 'docmitr', 'innent'];

/* ---------- date helpers ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toIndex = (ym: string) => { const [y, m] = ym.split('-').map(Number); return y * 12 + (m - 1); };
const nowIndex = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
export const formatMonth = (ym: string | null) => { if (!ym) return 'Present'; const [y, m] = ym.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };
export const months = (e: Experience) => Math.max(1, (e.end ? toIndex(e.end) : nowIndex()) - toIndex(e.start));
export const duration = (e: Experience) => { const t = months(e), y = Math.floor(t / 12), m = t % 12; return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo` : ''].filter(Boolean).join(' '); };
export const careerStartYear = 2018;
