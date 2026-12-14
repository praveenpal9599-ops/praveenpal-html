export type Service = {
  slug: string; title: string; headline: string; description: string;
  intro: string; capabilities: { title: string; description: string }[];
  problems: string[]; technologies: string[]; category: string;
};
export const services: Service[] = [
  { slug: 'ai-machine-learning', title: 'AI & Machine Learning', headline: 'Intelligence, built into the way you work.', description: 'Practical AI that connects business context to everyday decisions.', intro: 'A compelling demo is only the beginning. We shape AI around the people, information and decisions in your business, with evaluation and control built in from the start.', category: 'Software', problems: ['AI experiments never reach daily use.', 'Knowledge is scattered across tools and documents.', 'Manual review slows important decisions.'], technologies: ['Python', 'PyTorch', 'OpenAI', 'LangChain', 'Vector databases'], capabilities: [{title:'AI workflow engineering',description:'Connect language models to approved data and real business processes, with human review where it matters.'},{title:'Knowledge & retrieval',description:'Make internal information discoverable through permission-aware retrieval and grounded answers.'},{title:'Predictive intelligence',description:'Explore forecasting, classification and decision support against measurable business questions.'},{title:'Evaluation & governance',description:'Build repeatable quality checks, observability, cost controls and clear boundaries for automation.'}] },
  { slug: 'custom-software-development', title: 'Custom Software Development', headline: 'Software shaped around your business.', description: 'Purpose-built platforms, integrations and tools for the way you operate.', intro: 'When commercial tools no longer fit, the answer starts with understanding the operation. We translate your workflows and business rules into software your team can own and evolve.', category: 'Software', problems: ['Your operation has outgrown off-the-shelf tools.', 'Teams repeat the same work across systems.', 'A promising prototype needs a path to production.'], technologies: ['React', 'TypeScript', 'Node.js', '.NET', 'PostgreSQL'], capabilities: [{title:'Enterprise platforms',description:'Build coherent operating systems for complex permissions, approvals and business rules.'},{title:'Customer & partner portals',description:'Create useful digital experiences for the people who work with your business.'},{title:'API & system integration',description:'Connect existing tools with reliable interfaces, traceable data flows and failure handling.'},{title:'Product engineering',description:'Move from a defined product opportunity to maintainable, production-ready software.'}] },
  { slug: 'mobile-app-development', title: 'Mobile App Development', headline: 'Built for the moments that matter.', description: 'Mobile experiences that work wherever your users do.', intro: 'Great mobile software respects its environment: short interactions, unreliable networks and people on the move. We design and engineer apps that make those moments simpler.', category: 'Software', problems: ['A desktop workflow does not work in the field.', 'Users need reliable access on the move.', 'Your mobile experience feels disconnected.'], technologies: ['React Native', 'Swift', 'Kotlin', 'Flutter', 'Firebase'], capabilities: [{title:'iOS & Android applications',description:'Choose native or cross-platform architecture around the product, team and long-term requirements.'},{title:'Offline-ready workflows',description:'Design local storage, sync and recovery for users outside reliable connectivity.'},{title:'Connected experiences',description:'Integrate identity, payments, notifications and existing business systems.'},{title:'Release & evolution',description:'Plan testing, store submission, crash visibility and ongoing product refinement.'}] },
  { slug: 'product-design', title: 'Product Design', headline: 'Clarity before the first line of code.', description: 'Research, strategy and interfaces that make complex work feel simple.', intro: 'Good design begins with the task behind the screen. We connect user needs and business goals, test the hard assumptions and give engineering a clear, usable product direction.', category: 'Software', problems: ['People avoid the tools designed for them.', 'The product direction is still uncertain.', 'Interfaces have become inconsistent.'], technologies: ['Figma', 'Design systems', 'Prototyping', 'User research', 'Accessibility'], capabilities: [{title:'Discovery & product strategy',description:'Map user tasks, business constraints and the opportunities worth pursuing.'},{title:'UX architecture',description:'Structure workflows, content and navigation around how people actually work.'},{title:'Interface design',description:'Create responsive, accessible interfaces with purposeful visual hierarchy.'},{title:'Design systems',description:'Give teams reusable components, clear standards and a shared product language.'}] },
  { slug: 'cloud-development', title: 'Cloud Development', headline: 'A stronger foundation for what comes next.', description: 'Cloud architecture designed for growth, resilience and control.', intro: 'Infrastructure should support the business without becoming a daily distraction. We plan and build cloud environments with continuity, security, cost visibility and ownership in mind.', category: 'Infrastructure & Intelligence', problems: ['Growth is exposing infrastructure constraints.', 'Cloud costs are difficult to explain.', 'Recovery depends on manual intervention.'], technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Terraform'], capabilities: [{title:'Cloud architecture',description:'Define dependable service boundaries, deployment patterns and operational responsibilities.'},{title:'Migration planning',description:'Move workloads in practical increments with tested rollback and continuity plans.'},{title:'Cloud-native engineering',description:'Build services that use managed infrastructure where it makes operational sense.'},{title:'Reliability & cost review',description:'Make performance, resilience and spend visible so teams can make informed decisions.'}] },
  { slug: 'devops', title: 'DevOps', headline: 'Make shipping a habit. Keep reliability a standard.', description: 'Delivery pipelines and operational practices that keep software moving.', intro: 'Dependable delivery is built into the system. We connect engineering and operations through repeatable releases, observable services and clear recovery practices.', category: 'Infrastructure & Intelligence', problems: ['Releases are slow, manual or stressful.', 'Failures surface through customer complaints.', 'Environments behave differently.'], technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'Terraform', 'OpenTelemetry'], capabilities: [{title:'CI/CD pipelines',description:'Automate checks and deployment with explicit approvals and safe release strategies.'},{title:'Infrastructure as code',description:'Make environments reproducible, reviewable and easier to maintain.'},{title:'Observability',description:'Connect logs, metrics and traces to meaningful service health signals.'},{title:'Operational readiness',description:'Define runbooks, recovery procedures and ownership before the next incident.'}] },
  { slug: 'data-analytics', title: 'Data & Analytics', headline: 'Turn information into the next decision.', description: 'Connected data, trustworthy reporting and useful business intelligence.', intro: 'More dashboards do not automatically mean better decisions. We work backwards from the questions your team needs to answer, then establish the data and definitions behind them.', category: 'Infrastructure & Intelligence', problems: ['Different reports tell different stories.', 'Reporting still depends on spreadsheets.', 'Useful data lives in disconnected systems.'], technologies: ['Power BI', 'SQL', 'Python', 'dbt', 'Snowflake'], capabilities: [{title:'Data pipelines',description:'Connect sources with reliable ingestion, transformation and quality checks.'},{title:'Analytics architecture',description:'Build durable data models with documented definitions and responsible access.'},{title:'Business intelligence',description:'Put meaningful measures into the workflows where decisions happen.'},{title:'Reporting automation',description:'Replace repetitive assembly with repeatable, auditable reporting processes.'}] },
  { slug: 'performance-marketing', title: 'Performance Marketing', headline: 'Be found, chosen and remembered.', description: 'AEO, SEO, paid media and social growth, measured against real business outcomes.', intro: 'Attention is spread across search engines, AI answers, social feeds and ad platforms. We connect AEO, SEO, digital marketing, paid ads and SMO into one measurable growth system, so every channel earns its budget and compounds over time.', category: 'Infrastructure & Intelligence', problems: ['Traffic is growing, but enquiries and sales are not.', 'Your brand is missing from search results and AI answers.', 'Ad spend keeps rising while returns stay unclear.'], technologies: ['Google Ads', 'Meta Ads', 'Google Analytics', 'Search Console', 'Semrush'], capabilities: [{title:'AEO & SEO',description:'Technical SEO, content and structured data that help you rank in search and get cited in AI answers from ChatGPT, Gemini and Perplexity.'},{title:'Paid advertising',description:'Search, social and display campaigns on Google, Meta and LinkedIn, with clear targeting, testing and budget control.'},{title:'Social media optimization',description:'Consistent profiles, content calendars and community engagement that build reach and trust on the right platforms.'},{title:'Digital marketing & analytics',description:'Conversion tracking, landing page optimization and reporting that tie every channel to leads, sales and cost per acquisition.'}] }
];
/** Full case-study content for a project page (projects without it use the concept template). */
export type CaseStudy = {
  headline: string;
  intro: string[];
  decision: string;
  built: { heading: string; link?: { label: string; href: string }; items: { lead: string; text: string }[] }[];
  gallery?: { src: string; caption: string }[];
  galleryHeading?: { eyebrow: string; title: string; description: string };
  /** 'phone' (default) frames app screens; 'browser' frames desktop/web screens. */
  galleryStyle?: 'phone' | 'browser';
  deliveredTitle?: string;
  ctaTitle?: string;
  stats: { value: string; label: string }[];
  engagement: { label: string; value: string }[];
  links: { label: string; href: string }[];
};
export type Project = { slug:string; name:string; title:string; category:string; description:string; tags:string[]; color:string; motif:'orbit'|'layers'|'nodes'|'grid'|'wave'| 'web' |'about' |'softwaredev' |'clouddevelopment' |'mobileappdevelopment' |'productdesign' |'devops' |'dataanalytics' |'softwaremodernization'; services:string[]; challenge:string; direction:string ; image?:string; caseStudy?:CaseStudy };
export const projects: Project[] = [
  {slug:'green-vision-admin',name:'Green Vision · Mobile Admin',title:'Mobile admin app for a field cleaning crew',category:'Field Service',description:'A mobile admin app designed in Figma for Green Vision Cleansing that puts shift timing, time cards, job sites and crew management in one place for owners and supervisors on the move.',tags:['Mobile App','Figma','Field Service'],color:'#0a6fb0',motif:'nodes',image:'/images/work/green-vision-admin/cover-card.jpg',services:[],challenge:'Supervisors were running crews, hours and job sites from scattered tools and a desktop portal they rarely sat in front of.',direction:'A calm, thumb-friendly admin app with five tabs, built around the day: clock in, check hours, review sites, manage the crew.',
   caseStudy:{
    headline:'Run the whole crew from one pocket.',
    intro:[
      'Green Vision Cleansing runs cleaning crews across job sites in and around Dallas, Texas. Owners and supervisors spend their day in the field, not at a desk, so the admin tools had to live on the phone.',
      'I designed the mobile admin app in Figma: a focused set of screens that let an administrator track their own shift, approve time cards, see what every project costs and manage who is on the crew.'
    ],
    decision:'Everything is organised around five tabs that mirror a supervisor’s day: Clock, Time Cards, Tasks, Projects and Crew. A soft blue gradient and white cards keep dense data easy to scan outdoors, numbers are set large, and each status has its own colour: green for working and approved, amber for invited and unallocated. Every screen answers one question at a glance before offering detail.',
    built:[
      {heading:'Mobile admin app (iOS, Figma)', link:{label:'Open in Figma', href:'https://www.figma.com/design/xnaH7nS4bLtO108CJ85BjX/Green-Vision-Cleansing-%C2%B7-Mobile-Admin.fig?node-id=2-3&t=EX0LwHZr0yRRJwlp-1'}, items:[
        {lead:'Clock.', text:'A live shift timer with Working status, one-tap Start break and Finish work, start and finish times, and a log of breaks that can be deleted.'},
        {lead:'My Dashboard.', text:'The administrator’s profile and role, all, completed, ongoing and upcoming projects and tasks, and a crew overview with a shortcut to the team.'},
        {lead:'Time Cards.', text:'A date picker and week strip, total working hours, worker search and cards showing start, break, finish, minutes worked, GPS and approval status.'},
        {lead:'Project Details.', text:'The service location on a map with its address, a date and period filter, and totals for miles, travel time, time spent and cost, plus an employee listing.'},
        {lead:'Crew.', text:'Invited, active and inactive counts, invitation cards with contact details and clear empty states that explain what will appear and when.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/green-vision-admin/app-clock.webp', caption:'Shift timer'},
      {src:'/images/work/green-vision-admin/app-dashboard.webp', caption:'My dashboard'},
      {src:'/images/work/green-vision-admin/app-timecards.webp', caption:'Time cards'},
      {src:'/images/work/green-vision-admin/app-project.webp', caption:'Project details'},
      {src:'/images/work/green-vision-admin/app-crew.webp', caption:'Crew management'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'One screen, one question.', description:'How long have I worked? Who is on the clock? What is this site costing? Each screen answers one supervisor question first, then gives the detail.'},
    deliveredTitle:'The admin portal, in the field.',
    ctaTitle:'Designing a field service or workforce app?',
    stats:[
      {value:'5', label:'Core tabs: Clock, Time Cards, Tasks, Projects, Crew'},
      {value:'12+', label:'Admin screens designed in Figma'},
      {value:'3', label:'Crew states: invited, active and inactive'},
      {value:'1 tap', label:'To start a break or finish work'}
    ],
    engagement:[
      {label:'Client', value:'Green Vision Cleansing, Dallas, Texas'},
      {label:'Industry', value:'Field service / Commercial cleaning'},
      {label:'Platform', value:'iOS (mobile admin)'},
      {label:'My role', value:'UI/UX design, interaction design, Figma'}
    ],
    links:[
      {label:'View the design in Figma', href:'https://www.figma.com/design/xnaH7nS4bLtO108CJ85BjX/Green-Vision-Cleansing-%C2%B7-Mobile-Admin.fig?node-id=2-3&t=EX0LwHZr0yRRJwlp-1'}
    ]
   }},
  {slug:'lionheart',name:'Lionheart Clinic',title:'Website design for a concierge integrative medicine clinic',category:'Healthcare',description:'A calm, editorial website design in Figma for Lionheart Clinic, a concierge integrative medicine practice in Dallas, Texas, built to make patients feel heard before their first visit.',tags:['Website Design','Figma','Healthcare'],color:'#b4581f',motif:'web',image:'/images/work/lionheart/cover-card.jpg',services:[],challenge:'Most healthcare websites feel as rushed and transactional as the care Lionheart sets out to replace.',direction:'An editorial, warm and unhurried website that tells the clinic’s story and makes booking a consultation effortless.',
   caseStudy:{
    headline:'Healthcare that feels like being listened to.',
    intro:[
      'Lionheart Clinic is a concierge integrative medicine practice in Dallas, Texas, led by Dr. Eversull. It offers integrative medicine, personalised health plans and therapies for people who want more than a seven-minute visit.',
      'The brief was a homepage that carries the same promise as the clinic itself: you will be listened to, respected and treated as a whole person.'
    ],
    decision:'I designed the site like a calm editorial magazine rather than a medical directory. Warm, natural photography, generous white space and quiet uppercase headings set the tone, while dark full-width bands give the care pathways and the closing call to action weight. Booking is never more than one step away: the hero holds an appointment bar for service, preferred date and in-clinic or virtual visits.',
    built:[
      {heading:'Homepage design (Desktop, 1440)', link:{label:'Open in Figma', href:'https://www.figma.com/design/ItwTpzIxXdxlhpTCFu0opQ/Lion-Heart?node-id=0-1&t=EX0LwHZr0yRRJwlp-1'}, items:[
        {lead:'Hero with instant booking.', text:'A sunset hero with the line “Living your healthiest life” and an appointment bar for service, preferred date and in-clinic or virtual visits.'},
        {lead:'Brand promise.', text:'A large typographic statement that contrasts rushed, transactional healthcare with the Lionheart experience.'},
        {lead:'Our Care carousel.', text:'Integrative Medicine, Specialized Plans and Therapies & Treatments as scrollable photo cards on a dark band, with a progress bar and arrows.'},
        {lead:'Meet the doctor and concierge medicine.', text:'Two editorial cards that introduce Dr. Eversull and explain the concierge model in plain language.'},
        {lead:'“Is Lionheart right for you?”', text:'A numbered checklist that helps visitors recognise themselves before they book a consultation.'},
        {lead:'Problem and proof.', text:'A full-bleed landscape section on fragmented, impersonal care, followed by a Google review slider and video patient stories.'},
        {lead:'Booking footer.', text:'A short appointment form, opening hours, contact details and the full Lionheart wordmark to close the page.'}
      ]}
    ],
    deliveredTitle:'A calmer first impression.',
    ctaTitle:'Need a website that builds trust before the first visit?',
    stats:[
      {value:'10+', label:'Homepage sections, from booking to patient stories'},
      {value:'3', label:'Care pathways presented in one carousel'},
      {value:'2', label:'Ways to book: in clinic or virtual'},
      {value:'1440', label:'Desktop layout designed in Figma'}
    ],
    engagement:[
      {label:'Client', value:'Lionheart Clinic, Dallas, Texas'},
      {label:'Industry', value:'Healthcare / Integrative & concierge medicine'},
      {label:'Platform', value:'Website (desktop)'},
      {label:'My role', value:'UI/UX design, visual design, Figma'}
    ],
    links:[
      {label:'View the design in Figma', href:'https://www.figma.com/design/ItwTpzIxXdxlhpTCFu0opQ/Lion-Heart?node-id=0-1&t=EX0LwHZr0yRRJwlp-1'}
    ]
   }},
  {slug:'you-me',name:'You-Me Global Education',title:'Website and parent app for a global school network',category:'Education',description:'A bilingual website and the You-Me Connect parent app, linking member schools, families and digital learning on one connected platform.',tags:['Website','Android App','EdTech'],color:'#3d2a7a',motif:'nodes',image:'/images/work/you-me/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'Member schools needed a clear public presence and enrollment path, while parents needed an everyday line to their children’s schools.',direction:'A bilingual website for schools and the You-Me Connect Android app for parents, sharing the same school data.',
   caseStudy:{
    headline:'Connecting schools and families on one learning platform.',
    intro:[
      'You-Me Global Education is a US-based EdTech membership organization for independent and private schools. Members get a digital library of eBooks, audiobooks, read-alongs and videos, plus You-Me Live for virtual classes, chat and video calls.',
      'The organization needed two things: a public website that explains the membership and brings schools into enrollment, and a mobile app that gives parents a direct, everyday line to their children’s schools.'
    ],
    decision:'Rather than building two disconnected products, we treated the website and the app as two doors into the same platform. Schools enroll and sign in through the website, and the information they manage (students, classes, reports and fees) reaches parents in the app. Both were built for English and French, because many member schools teach in French.',
    built:[
      {heading:'The website', link:{label:'you-me-globaleducation.org', href:'https://you-me-globaleducation.org/'}, items:[
        {lead:'Membership story.', text:'Clear pages for membership benefits, digital classroom resources, services and the annual conference.'},
        {lead:'School enrollment and login.', text:'An enrollment flow and a dedicated portal where member schools sign in.'},
        {lead:'Bilingual by design.', text:'Complete English and French versions of the site for an international audience.'},
        {lead:'You-Me Live showcase.', text:'Introduces virtual classes, You-Me Chat, video calling and the digital library.'}
      ]},
      {heading:'The mobile app: You-Me Connect', link:{label:'Google Play', href:'https://play.google.com/store/apps/details?id=com.youmeglobal.app'}, items:[
        {lead:'Family dashboard.', text:'Every child in one place, with name, class and school at a glance.'},
        {lead:'Contact School.', text:'Parents choose a student and a topic such as fees, attach a file and send it straight to the school.'},
        {lead:'Reports.', text:'Report cards, fees, journal and attendance, organized into simple tabs.'},
        {lead:'You-Me Live and alerts.', text:'One tap into live learning, with notifications from the school.'},
        {lead:'Privacy built in.', text:'Data is encrypted in transit and families can request deletion of their data.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/you-me/app-screen-1.jpg', caption:'Family dashboard'},
      {src:'/images/work/you-me/app-screen-2.jpg', caption:'Contact School'},
      {src:'/images/work/you-me/app-screen-3.jpg', caption:'Reports'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'Built for busy parents.', description:'Every screen answers one question a parent has about their child’s school day.'},
    deliveredTitle:'One platform, two front doors.',
    ctaTitle:'Have a platform to connect?',
    stats:[
      {value:'2', label:'Connected platforms: website and Android app'},
      {value:'2', label:'Languages: English and French'},
      {value:'4', label:'Parent modules: Home, Contact, You-Me Live, Reports'},
      {value:'1K+', label:'Installs on Google Play'}
    ],
    engagement:[
      {label:'Client', value:'You-Me Global Education'},
      {label:'Industry', value:'Education / EdTech'},
      {label:'Platforms', value:'Web, Android'},
      {label:'Services', value:'Web design & development, mobile app development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://you-me-globaleducation.org/'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.youmeglobal.app'}
    ]
   }},
  {slug:'benefittz',name:'Benefittz',title:'Digital loyalty and membership app for local businesses',category:'Loyalty & Rewards',description:'Benefittz, a website and iOS and Android app that replace plastic reward cards with a virtual membership card, unlocking discounts and reward points at partner outlets nearby.',tags:['Loyalty App','iOS & Android App','Rewards'],color:'#e11d2a',motif:'nodes',image:'/images/work/benefittz/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'Shoppers carry a different reward card for every shop, and local businesses have no simple way to bring customers back.',direction:'One virtual membership card that works across many kinds of local outlets, with discounts, points and offers in a single app.',
   caseStudy:{
    headline:'One membership card for every shop in town.',
    intro:[
      'Benefittz is a digital loyalty and membership platform from Faridabad, India, operated by A Gulati Delite LLP. Members get discounts and reward coupons at partner outlets: restaurants, grocery stores, chemists, hospitals, salons, gyms, hotels, pet care, tyre shops and car modification services.',
      'The goal was to replace a wallet full of plastic reward cards with one phone-based membership, and to give local merchants a steady stream of repeat customers without running their own loyalty schemes.'
    ],
    decision:'We designed Benefittz around one simple loop: discover a nearby outlet, show your card, save money, earn points. Location sits at the top of every screen, so offers are always local and sorted by distance. The membership card is virtual, with a QR code and card number the merchant can verify in seconds. Tiered plans (a free trial, monthly and yearly) keep the entry point low, and points, a leaderboard and a running savings total give members a reason to come back.',
    built:[
      {heading:'The website', link:{label:'benefittz.co.in', href:'https://benefittz.co.in/'}, items:[
        {lead:'Membership plans.', text:'A clear comparison of the 7-day free trial, the Monthly plan and the Yearly plan, with the discount and device access each one includes.'},
        {lead:'How it works.', text:'Buy a membership, receive reward coupons and redeem discounts at participating outlets, explained in plain steps.'},
        {lead:'Why choose us.', text:'Virtual card, one-tap redemption, personalised offers, smart alerts and tiered benefits.'},
        {lead:'App downloads and support.', text:'Direct links to the App Store and Google Play, plus contact, privacy and terms pages.'}
      ]},
      {heading:'The mobile app: Benefittz for iOS and Android', link:{label:'App Store', href:'https://apps.apple.com/in/app/benefittz/id6746153320'}, items:[
        {lead:'Location-aware home.', text:'A personal greeting, search, “In the mood for” categories and trending outlets for the member’s area.'},
        {lead:'Perks near you.', text:'Partner outlets with ratings, opening hours and distance, plus bookmarks for favourite shops.'},
        {lead:'Virtual membership card.', text:'Plan, expiry, QR code and card number in one place, with lifetime transactions and savings.'},
        {lead:'Points and leaderboard.', text:'Points earned at each outlet, a weekly, monthly and yearly leaderboard and a dated rewards history.'},
        {lead:'Transaction history.', text:'Every purchase with its outlet, amount, date and payment status, searchable by shop.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/benefittz/app-home.jpg', caption:'Location-aware home'},
      {src:'/images/work/benefittz/app-perks.jpg', caption:'Perks near you'},
      {src:'/images/work/benefittz/app-membership.jpg', caption:'Virtual membership card'},
      {src:'/images/work/benefittz/app-rewards.jpg', caption:'Points and rewards'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'Find it, show it, save.', description:'Every screen answers one question a member has: where can I save, how much have I saved and what have I earned. Member contact details and card numbers are hidden in these images.'},
    deliveredTitle:'Loyalty without the plastic.',
    ctaTitle:'Building a loyalty or rewards product?',
    stats:[
      {value:'10+', label:'Partner categories, from healthcare to restaurants'},
      {value:'3', label:'Membership tiers: Trial, Monthly and Yearly'},
      {value:'1K+', label:'Installs on Google Play'},
      {value:'4.3★', label:'Rating on the App Store'}
    ],
    engagement:[
      {label:'Client', value:'Benefittz (A Gulati Delite LLP)'},
      {label:'Industry', value:'Loyalty & Rewards / Local commerce'},
      {label:'Platforms', value:'Web, iOS, Android'},
      {label:'Services', value:'Mobile app development, web development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://benefittz.co.in/'},
      {label:'Download on the App Store', href:'https://apps.apple.com/in/app/benefittz/id6746153320'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.benefitt.app&hl=en_IN'}
    ]
   }},
   {slug:'royal-globall',name:'Royal Globall',title:'E-commerce website and shopping app for a global retail brand',category:'E-commerce',description:'An online store and the Royal Globall shopping app for iOS and Android, taking shoppers from browsing to checkout and helping bulk buyers request trade pricing.',tags:['E-commerce Website','iOS & Android App','Retail'],color:'#1d8a63',motif:'nodes',image:'/images/work/royal-globall/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'A growing catalog across fashion, electronics, toys and drinkware had to feel easy to shop on any device, for both retail customers and bulk buyers.',direction:'One commerce platform behind a website and native-feeling iOS and Android apps, sharing the same catalog, cart and orders.',
   caseStudy:{
    headline:'One store, every screen: shopping made simple.',
    intro:[
      'Royal Globall is an e-commerce brand offering consumer products across fashion and lifestyle, electronics and accessories, toys and drinkware. It runs a catalog of more than 5,000 products from a fulfillment center in Albany, Oregon, serving the US and global markets.',
      'The brand needed a storefront that makes a wide catalog easy to browse and buy from, and a mobile app that gives repeat customers a faster path from search to checkout, with room to serve wholesale buyers as well.'
    ],
    decision:'We built the website and the apps on one shared commerce backend, so products, prices, stock, carts and orders stay in sync wherever a customer shops. The mobile experience is designed around three everyday moments: finding a product, checking out with confidence and tracking what was ordered. Delivery location sits at the top of the app, so shoppers always know whether an item can reach them, and a bulk-order path lets trade buyers request pricing without leaving the store.',
    built:[
      {heading:'The online store', link:{label:'royalgloball.com', href:'https://royalgloball.com/'}, items:[
        {lead:'Category-led storefront.', text:'Fashion & Lifestyle, Electronics & Accessories, Toys & Fun and Drinkware, with Today’s Deals, New Arrivals and Best Sellers on the home page.'},
        {lead:'Product pages that sell.', text:'Sale and list prices, colour variants, stock status and customer reviews on every product.'},
        {lead:'Delivery check.', text:'Shoppers enter a postcode to confirm delivery before they buy, with billing for the US and India.'},
        {lead:'Bulk order enquiries.', text:'A dedicated form for wholesale buyers to request the best pricing, with a 24-hour response promise.'},
        {lead:'Accounts and policies.', text:'Sign-in, returns and orders, plus clear shipping, refund and warranty pages.'}
      ]},
      {heading:'The mobile app: Royal Globall for iOS and Android', link:{label:'App Store', href:'https://apps.apple.com/au/app/royal-globall/id6755427666'}, items:[
        {lead:'Search-first home.', text:'A persistent search bar, delivery location, category shortcuts, promotional banners and Best Sellers on one screen.'},
        {lead:'Cart and checkout.', text:'Quantity controls, save for later, gift card and promo codes, and a one-tap Proceed to Buy.'},
        {lead:'Order history.', text:'A purchase history that lists every order with its date, one tap from the details.'},
        {lead:'B2B portal.', text:'A business portal for trade customers, added as the app grew.'},
        {lead:'Privacy built in.', text:'Data is encrypted in transit and customers can request deletion of their data.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/royal-globall/app-home.jpg', caption:'Home and Best Sellers'},
      {src:'/images/work/royal-globall/app-cart.jpg', caption:'Cart and checkout'},
      {src:'/images/work/royal-globall/app-orders.jpg', caption:'Order history'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'From search to checkout.', description:'Every screen keeps the next step obvious: find it, add it, buy it, track it. Customer addresses are hidden in these images.'},
    deliveredTitle:'One catalog, three storefronts.',
    ctaTitle:'Ready to sell on every screen?',
    stats:[
      {value:'3', label:'Storefronts: website, iOS and Android'},
      {value:'5,000+', label:'Products in the catalog'},
      {value:'4', label:'Shopping categories at launch'},
      {value:'20', label:'App releases in the first six months'}
    ],
    engagement:[
      {label:'Client', value:'Royal Globall'},
      {label:'Industry', value:'E-commerce / Retail'},
      {label:'Platforms', value:'Web, iOS, Android'},
      {label:'Services', value:'E-commerce development, mobile app development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://royalgloball.com/'},
      {label:'Download on the App Store', href:'https://apps.apple.com/au/app/royal-globall/id6755427666'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.royal.global&hl=en_IN'}
    ]
   }}, 
  {slug:'seajob',name:'Seajob',title:'Maritime job portal and seafarer app',category:'Maritime',description:'A maritime job portal and Android app connecting seafarers with licensed manning agencies and shipping companies.',tags:['Job Portal','Android App','Maritime'],color:'#1aa6a6',motif:'nodes',image:'/images/work/seajob/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'Seafarers carry far more than a CV: passports, seaman books, certificates and sea service, often with little connectivity at sea.',direction:'One complete seafarer profile that powers job search, applications and visibility across the website and the app.',
   caseStudy:{
    headline:'Putting the right crew in front of the right ship.',
    intro:[
      'Seajob.net, run by Sea Line Group, describes itself as India’s most trusted maritime job portal. Seafarers, shipping companies, manning agencies and maritime institutes use it to find people and opportunities across Merchant Navy, offshore, passenger vessel and shore-based roles.',
      'A seafarer’s profile carries far more than a CV: passport and visa, seaman book, certificates of competency, courses and years of sea service. Seajob needed a platform that captures all of it once and puts it to work in every application, including from a phone between voyages.'
    ],
    decision:'We built the platform around one complete seafarer profile. Candidates enter their documents and sea experience once, and both the website and the Android app use that same record to search, apply and stay visible to the companies that matter. Because jobs are posted by licensed manning agencies and maritime companies, account approval is tied to experience, qualifications and Certificate of Competency.',
    built:[
      {heading:'The website', link:{label:'seajob.net', href:'https://www.seajob.net/'}, items:[
        {lead:'Jobs by sector.', text:'Listings for Merchant Navy, offshore, passenger vessel and shore jobs, plus a dedicated urgent jobs channel.'},
        {lead:'Company showcase.', text:'Featured, top listed and listed company sections that give shipping and manning employers visibility.'},
        {lead:'Accounts for seafarers.', text:'Registration and login, with subscription and survey access.'},
        {lead:'Community and content.', text:'Events and seminars, the Sea and Job magazine, the Seajob Indian Anchor Awards and a WhatsApp news channel.'}
      ]},
      {heading:'The mobile app', link:{label:'Google Play', href:'https://play.google.com/store/apps/details?id=com.seajob.reseajobs'}, items:[
        {lead:'Guided sign-up and login.', text:'Onboarding, account creation and secure login, with links to Seajob’s social channels.'},
        {lead:'Complete seafarer profile.', text:'Personal, contact, passport and visa, seaman book, certificate, academic, course, DCE and sea experience details, each editable on the phone.'},
        {lead:'Search and apply in bulk.', text:'Search jobs, select several companies from one list and apply to all of them at once, or post a resume to many companies in one step.'},
        {lead:'Viewed by company.', text:'Seafarers can see which companies have looked at their profile.'},
        {lead:'Profile privacy.', text:'Hide or unhide individual companies to control exactly who can see the profile.'},
        {lead:'Industry news.', text:'A live ticker with shipping news and the latest SeaAndJob magazine.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/seajob/app-screen-4.jpg', caption:'Dashboard'},
      {src:'/images/work/seajob/app-screen-5.jpg', caption:'Seafarer profile'},
      {src:'/images/work/seajob/app-screen-7.jpg', caption:'Apply in bulk'},
      {src:'/images/work/seajob/app-screen-8.jpg', caption:'Profile privacy'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'Built for life at sea.', description:'Short, focused screens that let seafarers manage their careers from a phone, between voyages.'},
    stats:[
      {value:'100K+', label:'Installs on Google Play'},
      {value:'9', label:'Profile sections, from passport to sea experience'},
      {value:'4', label:'Job sectors: Merchant Navy, offshore, passenger vessel, shore'},
      {value:'2', label:'Channels: website and mobile app'}
    ],
    deliveredTitle:'One profile, every opportunity.',
    ctaTitle:'Building a marketplace of your own?',
    engagement:[
      {label:'Client', value:'Seajob (Sea Line Group)'},
      {label:'Industry', value:'Maritime recruitment'},
      {label:'Platforms', value:'Web, Android'},
      {label:'Services', value:'Web development, mobile app development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://www.seajob.net/'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.seajob.reseajobs'}
    ]
   }},
  {slug:'asian-hospital',name:'Asian Hospital',title:'Hospital website and patient appointment app',category:'Healthcare',description:'A hospital website and the Asian Connect app that take patients from finding the right specialist to a booked, paid consultation.',tags:['Hospital Website','Android App','HealthTech'],color:'#1aa3e8',motif:'nodes',image:'/images/work/asian/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'A large multi-speciality hospital network needed its depth to be easy to navigate, and booking to be simple.',direction:'One patient journey across web and mobile: discover a speciality and doctor, then book, pay and follow up from a phone.',
   caseStudy:{
    headline:'From finding a specialist to a confirmed consultation.',
    intro:[
      'Asian Institute of Medical Sciences in Faridabad is the flagship hospital of Asian Healthcare, a network spanning Delhi NCR and other Indian cities. It offers 24+ specialities and 15 centres of excellence, from cancer care and cardiac sciences to robotic surgery, and welcomes patients from more than 50 countries.',
      'The hospital needed a website that makes all of that depth easy to navigate for local and international patients, and an app that turns the search for a doctor into a confirmed, paid appointment.'
    ],
    decision:'We designed the website and the app as one patient journey rather than two separate products. Patients discover a speciality and a doctor on the web, then book, pay and follow up from their phone. The app works across the Asian hospital network, so a patient can switch hospital location and still see the right doctors, fees and slots.',
    built:[
      {heading:'The website', link:{label:'aimsindia.com', href:'https://www.aimsindia.com/'}, items:[
        {lead:'Centres of excellence and specialities.', text:'Dedicated sections for 15 centres of excellence and 24+ specialities, plus a Diseases A–Z library.'},
        {lead:'Find a doctor and book.', text:'A doctor directory, appointment booking and health check-up packages.'},
        {lead:'International patients.', text:'A complete journey covering countries served, admission, payment, the visa process, a brochure and an enquiry form.'},
        {lead:'One network, many hospitals.', text:'Pages for the Asian network and ventures, including Faridabad, Moradabad, Dhanbad, Patna, Asian Clinic and Asian Labs.'},
        {lead:'Content that builds trust.', text:'News, patient stories, awards, blogs, a virtual tour, academics and careers.'}
      ]},
      {heading:'The mobile app: Asian Connect', link:{label:'Google Play', href:'https://play.google.com/store/apps/details?id=com.asianhospital'}, items:[
        {lead:'Patient and doctor sign-in.', text:'Patients sign in with their mobile number; doctors use their own username and password.'},
        {lead:'Hospital dashboard.', text:'Choose the hospital location, then book appointments, view reports, see upcoming appointments and add family members.'},
        {lead:'Choose a doctor.', text:'Browse doctors by speciality, with online and in-person consultation fees shown on every profile.'},
        {lead:'Book a slot.', text:'Pick online or in-person, choose a date and a time slot, and see OPD details before confirming.'},
        {lead:'Confirm and pay.', text:'Book for yourself or a relative, review the billing summary and pay, with a timer that holds the slot during checkout.'},
        {lead:'Privacy built in.', text:'Data is encrypted in transit and patients can request deletion of their data.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/asian/app-dashboard.jpg', caption:'Hospital dashboard'},
      {src:'/images/work/asian/app-doctors.jpg', caption:'Choose a doctor'},
      {src:'/images/work/asian/app-slot.jpg', caption:'Book a slot'},
      {src:'/images/work/asian/app-confirm.jpg', caption:'Confirm and pay'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'Care, a few taps away.', description:'From choosing a doctor to paying for the visit, each step fits on a single screen.'},
    stats:[
      {value:'50K+', label:'Installs on Google Play'},
      {value:'15', label:'Centres of excellence presented online'},
      {value:'24+', label:'Specialities to browse and book'},
      {value:'2', label:'Ways to consult: online and in person'}
    ],
    deliveredTitle:'One journey, from search to consultation.',
    ctaTitle:'Building a better patient experience?',
    engagement:[
      {label:'Client', value:'Asian Institute of Medical Sciences, Faridabad (Asian Healthcare)'},
      {label:'Industry', value:'Healthcare / Hospitals'},
      {label:'Platforms', value:'Web, Android'},
      {label:'Services', value:'Web design & development, mobile app development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://www.aimsindia.com/'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.asianhospital'}
    ]
   }},
  {slug:'tax-client-hub',name:'Tax Client Hub',title:'Practice management portal for tax firms',category:'Accounting & Tax',description:'Client Hub, a web portal that gives tax practices one place to manage clients, files and tasks, from the first request to final billing.',tags:['Web Portal','SaaS','Workflow'],color:'#5b3fd6',motif:'grid',image:'/images/work/taxclienthub/cover-card.jpg',services:['custom-software-development','product-design'],challenge:'Tax firms juggle hundreds of clients, thousands of documents and many returns at once.',direction:'One secure workspace where every client, file and task is visible, assigned and on schedule.',
   caseStudy:{
    headline:'Tax season, organised in one workspace.',
    intro:[
      'Tax Client Hub is a practice management portal for tax preparers. A firm’s team uses it to manage clients and prospects, collect and organise files, and move every return from the first request to final billing.',
      'Busy firms juggle hundreds of clients, thousands of documents and many returns at the same time. They needed one secure place where every client, file and task is visible, assigned and on schedule.'
    ],
    decision:'We designed the portal around the tax workflow itself rather than a generic to-do list. Every task carries tax-specific fields such as tax year, service and form type (for example, Form 1040), and moves across a board that mirrors how a firm actually works: client action needed, in progress, needs review, then billing and printing. Clients, files and team assignments all link back to those tasks, so anyone on the team can see what is waiting, and on whom.',
    built:[
      {heading:'The firm workspace', link:{label:'taxclienthub.com', href:'https://taxclienthub.com/'}, items:[
        {lead:'Home dashboard.', text:'A personal greeting with live counts of clients, files, tasks and client files, plus a sortable, searchable client list.'},
        {lead:'Client management.', text:'Clients, prospects and other contacts in separate tabs, with client type, company, assigned team member and joining date.'},
        {lead:'Team and assignments.', text:'Team members are assigned to clients and tasks, and appear on every card so ownership is never in doubt.'},
        {lead:'Files, forms and email.', text:'A central file library with unread counts, form categories and built-in email in the same workspace.'},
        {lead:'Secure client access.', text:'A login and sign-up portal for clients, with password recovery.'}
      ]},
      {heading:'The tax workflow', items:[
        {lead:'Kanban task board.', text:'Columns for client action needed, in progress, needs review and billing/printing, with priority, dates, form type and assignee on every card.'},
        {lead:'Tax-ready tasks.', text:'Each task captures client, assignee, budgeted hours, priority, description, start and end dates, plus tax preparation fields for tax year and service.'},
        {lead:'Checklists.', text:'Reusable checklists that keep preparation consistent across the team.'},
        {lead:'All tasks view.', text:'A searchable list of every task with board settings and one-click export.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/taxclienthub/portal-dashboard.jpg', caption:'Home dashboard'},
      {src:'/images/work/taxclienthub/portal-tasks.jpg', caption:'Task board'},
      {src:'/images/work/taxclienthub/portal-add-task.jpg', caption:'Add a tax task'}
    ],
    galleryStyle:'browser',
    galleryHeading:{eyebrow:'Inside the portal', title:'Every return, in plain sight.', description:'Screens built around the questions a tax team asks all day: who is waiting, what is next and who owns it. Client details are hidden in these images.'},
    stats:[
      {value:'1,000+', label:'Clients managed in a single firm workspace'},
      {value:'2,000+', label:'Tasks tracked across the team'},
      {value:'5,500+', label:'Client files organised'},
      {value:'4', label:'Workflow stages, from client action to billing'}
    ],
    deliveredTitle:'One workspace for the whole practice.',
    ctaTitle:'Need a portal built around your workflow?',
    engagement:[
      {label:'Client', value:'Tax Client Hub'},
      {label:'Industry', value:'Accounting & tax services'},
      {label:'Platform', value:'Web portal (SaaS)'},
      {label:'Services', value:'Product design, UI/UX, custom software development'}
    ],
    links:[
      {label:'Visit Tax Client Hub', href:'https://taxclienthub.com/'}
    ]
   }},
  {slug:'ingenious-results',name:'Ingenious Results',title:'UI/UX and website design for an enterprise IT partner',category:'IT Services',description:'A design-led website for a Microsoft Dynamics 365 partner, turning a broad enterprise offering into clear paths for every kind of visitor.',tags:['UI/UX Design','Product Design','Website'],color:'#2ea3f2',motif:'web',image:'/images/work/ingenious/cover-card.jpg',services:['product-design','custom-software-development'],challenge:'A broad enterprise IT offering had to feel clear and credible to very different buyers.',direction:'A service-first information architecture, a calm visual language and trust signals on every scroll.',
   caseStudy:{
    headline:'Designing a clearer front door for an enterprise IT partner.',
    intro:[
      'Ingenious Results is a software, web, mobile and cloud engineering company and a Microsoft Dynamics 365 partner, serving clients across North America from offices in seven US cities. Its offering spans CRM and ERP, the Power Platform, managed cloud and security services, AI and government contracting.',
      'With that much breadth, the risk is a website that lists everything and explains nothing. Ingenious Results needed a site where a hospital CIO, a public-sector buyer and an ecommerce founder could each find their way in seconds, and leave confident they had found a serious partner.'
    ],
    decision:'We led with user experience before visuals. Instead of organising the site around the company’s internal structure, we organised it around the questions visitors arrive with: “Do I need a cloud solution?”, “Do I need IT consulting?”, “Do you work in my industry?”. Every section answers one of those questions and offers one clear next step, while the full depth of services stays one click away in the navigation.',
    built:[
      {heading:'UX and information architecture', link:{label:'ingeniousresults.com', href:'https://ingeniousresults.com/'}, items:[
        {lead:'Question-led hero.', text:'A three-slide hero that speaks to visitor intent (cloud, IT consulting, web, mobile and enterprise resources), each with a single “Explore Now” call to action.'},
        {lead:'Five service pillars.', text:'CRM & ERP, Business Applications, Managed Services, Ingenious AI and Government Contracting & Bidding, each with its sub-services, laid out as one scannable band directly under the hero and mirrored in the Services menu.'},
        {lead:'Industry-first wayfinding.', text:'Eight target-market cards, from healthcare and government to oil and gas, so buyers can confirm relevance before reading further.'},
        {lead:'A deliberate page rhythm.', text:'Who we are, partners, careers, industries and insights follow a sequence that builds trust step by step and ends in clear contact routes.'}
      ]},
      {heading:'Visual and interface design', items:[
        {lead:'Calm, confident palette.', text:'A professional blue system with a warm orange accent drawn from the lightbulb logo, used sparingly for emphasis and dividers.'},
        {lead:'One typeface, clear hierarchy.', text:'Poppins throughout, with consistent heading scales and generous spacing so dense enterprise content stays readable.'},
        {lead:'Image-led service tiles.', text:'Full-bleed photographic tiles with dark overlays keep five dense service lists legible and visually distinct.'},
        {lead:'Custom industry icons.', text:'A consistent set of illustrated icons gives each of the eight industries an instantly recognisable marker.'},
        {lead:'Trust built into the layout.', text:'A partner strip (Microsoft, Pax8, Sherweb, Cloudera, Tableau), photographed office locations and a live careers section make the company tangible.'},
        {lead:'Responsive by design.', text:'Mobile layouts with a stacked hero, a compact menu and full-width service tiles, designed alongside desktop rather than after it.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/ingenious/site-home.jpg', caption:'Home: hero and service pillars'},
      {src:'/images/work/ingenious/site-industries.jpg', caption:'Industries we serve'},
      {src:'/images/work/ingenious/site-about.jpg', caption:'Who we are and partners'}
    ],
    galleryStyle:'browser',
    galleryHeading:{eyebrow:'Design in detail', title:'Every section answers one question.', description:'From the first slide to the office map, each part of the page has a single job and a single next step.'},
    stats:[
      {value:'5', label:'Service pillars, each one click from the home page'},
      {value:'8', label:'Industries with their own illustrated entry point'},
      {value:'7', label:'US cities represented with office locations'},
      {value:'5', label:'Technology partners showcased'}
    ],
    deliveredTitle:'Breadth, made easy to navigate.',
    ctaTitle:'Does your website explain what you really do?',
    engagement:[
      {label:'Client', value:'Ingenious Results'},
      {label:'Industry', value:'IT services & Microsoft Dynamics 365 consulting'},
      {label:'Platform', value:'Responsive website'},
      {label:'Services', value:'UI/UX design, product design, information architecture, web design & development'}
    ],
    links:[
      {label:'Visit the website', href:'https://ingeniousresults.com/'}
    ]
   }},
  {slug:'docmitr',name:'DocMitr',title:'AI-powered EMR and clinic app for doctors',category:'Healthcare',description:'DocMitr, a cloud EMR and iOS app that runs a clinic’s OPD end to end: patient queue, consultation, e-prescriptions, billing and inventory.',tags:['EMR / Clinic SaaS','iOS App','HealthTech'],color:'#2563eb',motif:'nodes',image:'/images/work/docmitr/cover-card.jpg',services:['custom-software-development','mobile-app-development','product-design'],challenge:'Clinics lose hours to crowded OPDs, paper records, staff turnover and untracked consumables.',direction:'One cloud EMR, built around the doctor’s day, that runs the queue, the consultation and the back office from any device.',
   caseStudy:{
    headline:'An EMR built around the doctor’s day, not the paperwork.',
    intro:[
      'DocMitr is a cloud-based electronic medical records platform for clinics, from ARPK Healthcare in Faridabad, India. Built “by doctors, for doctors”, it brings patient records, appointments, e-prescriptions, billing, analytics and inventory into one secure system.',
      'Busy Indian OPDs face the same problems every day: crowded waiting rooms, paper files, frequent receptionist turnover, and consumables that run out or expire unnoticed. DocMitr needed to fix those problems without asking doctors and staff to learn a complicated system.'
    ],
    decision:'We built DocMitr around the real flow of an OPD day rather than around forms. The queue screen is the doctor’s home: tokens, check-ins, waiting time and payment status in one view. One tap opens a consultation where vitals, complaints, diagnosis, medicines and investigations are captured and turned into a printed prescription. Doctors and staff sign in with separate roles, so front-desk work stays simple and clinical data stays protected. Because the platform is browser-based, the same experience runs on a desktop, a tablet beside the patient or an iPhone.',
    built:[
      {heading:'The EMR platform', link:{label:'docmitr.in', href:'https://docmitr.in/'}, items:[
        {lead:'Live OPD queue.', text:'Filter by clinic, room, date and session, with token numbers, check-in, new or returning patient, payment status and average waiting time.'},
        {lead:'Walk-ins and booking.', text:'Add walk-in appointments in seconds, adjust timings and share a public booking page with patients.'},
        {lead:'Consultation workspace.', text:'Vitals (BP, pulse, weight, SpO2, temperature), complaints from a searchable symptom list, findings, diagnosis, medicines, investigations, instructions and procedures on one screen, with past history a click away.'},
        {lead:'E-prescriptions.', text:'Prescriptions are previewed and printed on the clinic’s own letterhead, with configurable templates, fonts and margins.'},
        {lead:'Billing and analytics.', text:'GST-ready invoices and a dashboard for footfall, revenue and no-shows.'},
        {lead:'Vaccine and inventory manager.', text:'Batch-level stock tracking for vaccines and consumables, with expiry alerts.'}
      ]},
      {heading:'The app: docMitr for iPhone and iPad', link:{label:'App Store', href:'https://apps.apple.com/ph/app/docmitr/id6755724255'}, items:[
        {lead:'Doctor and staff login.', text:'Separate sign-in paths, so each role sees only the tools it needs.'},
        {lead:'Clinic on the go.', text:'The full queue and consultation flow on iPad, and schedule management from an iPhone.'},
        {lead:'Clinic settings.', text:'Appointment slot length, maximum appointments per slot, clinic notes and a weekly schedule for every clinic.'},
        {lead:'Prescription templates.', text:'Choose a template and set the font, size, page size and margins so printouts match pre-printed letterheads.'},
        {lead:'Privacy built in.', text:'Role-based access, encryption and audit trails protect patient data.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/docmitr/web-queue.jpg', caption:'Live OPD queue'},
      {src:'/images/work/docmitr/web-consult.jpg', caption:'Consultation workspace'},
      {src:'/images/work/docmitr/web-login.jpg', caption:'Doctor and staff login'}
    ],
    galleryStyle:'browser',
    galleryHeading:{eyebrow:'Inside the platform', title:'From token to prescription.', description:'Screens built around the questions a clinic asks all day: who is waiting, who is next and what to prescribe. Patient phone numbers are hidden in these images.'},
    stats:[
      {value:'500+', label:'Clinics onboarded'},
      {value:'2M+', label:'Patient records secured'},
      {value:'40%', label:'Less administrative work per day'},
      {value:'48 hr', label:'Average time to go live'}
    ],
    deliveredTitle:'One system for the whole clinic.',
    ctaTitle:'Building software for healthcare?',
    engagement:[
      {label:'Client', value:'DocMitr (ARPK Healthcare Pvt Ltd)'},
      {label:'Industry', value:'Healthcare / Clinic software (EMR)'},
      {label:'Platforms', value:'Web, iOS (iPhone and iPad)'},
      {label:'Services', value:'Custom software development, mobile app development, product design'}
    ],
    links:[
      {label:'Visit the website', href:'https://docmitr.in/'},
      {label:'Download on the App Store', href:'https://apps.apple.com/ph/app/docmitr/id6755724255'}
    ]
   }},
 
 
  {slug:'green-vision',name:'Green Vision',title:'Workforce and job management app for a green cleaning business',category:'Field Service',description:'A Workyard-style workforce platform for Green Vision Cleansing: a web portal and iOS and Android apps for time tracking, GPS job sites, task scheduling, timesheets and job costing.',tags:['Workforce App','iOS & Android App','Field Service'],color:'#3f8f3a',motif:'nodes',image:'/images/work/green-vision/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'A growing cleaning company was running crews, clients, hours and invoices across calls, texts and spreadsheets, with no reliable record of who worked where and for how long.',direction:'One workforce platform, in the spirit of Workyard, that tracks every crew, job site, task and invoice from a web portal and a mobile app.',
   caseStudy:{
    headline:'Every crew, job and hour, tracked in one app.',
    intro:[
      'Green Vision Cleansing is a residential green cleaning business based in Burlington, Vermont. It makes its own 100% natural cleaning products from pure essential oils and serves environmentally conscious households.',
      'As the business grew, managing the work became harder than the cleaning itself. Crews moved between job sites, hours and overtime were tracked by hand, and clients had no easy view of upcoming jobs or what they owed. The company needed field-service software in the style of Workyard, shaped around how a cleaning business actually runs.'
    ],
    decision:'We built Green Vision as one platform with a web portal for the office and a mobile app for the field. Everything is organised around projects and tasks: a project is a client location, and each task is a scheduled clean with its crew, time window, status, chat and invoice. Crews clock in and out on their phones, GPS geofences confirm they are on site, and hours, mileage and labour costs flow automatically into timesheets and job-cost reports. Clients use the same app to see their projects, follow each task from upcoming to completed, and pay invoices.',
    built:[
      {heading:'The web portal', link:{label:'Web portal', href:'https://kingdomrisingstar.com/greenvision/login'}, items:[
        {lead:'Secure sign-in.', text:'One login for the business, with remember-me and password recovery.'},
        {lead:'Projects and work orders.', text:'Create client projects and schedule tasks on a calendar, with checklists and custom labels.'},
        {lead:'Timesheets and approvals.', text:'Filter hours by employee, pay period, date or job, with an audit trail of every change.'},
        {lead:'Job costing and reports.', text:'Hours, mileage and labour cost per job, with cost reports exported to Excel.'}
      ]},
      {heading:'The mobile app: Green Vision for iOS and Android', link:{label:'App Store', href:'https://apps.apple.com/la/app/green-vision-cleansing2-0/id6479843416'}, items:[
        {lead:'Time tracking.', text:'Clock in and out, live status of who is working, automatic overtime and break rules, and bulk clock actions for managers.'},
        {lead:'GPS job sites.', text:'Geofenced job sites with entry and exit logs, reminders, automatic mileage and real-time crew location.'},
        {lead:'Task dashboard.', text:'Upcoming, ongoing and completed tasks with time windows, assigned crew and a chat thread on each one.'},
        {lead:'Payments and invoices.', text:'Clients see the amount due on each task, view the invoice and pay from the app.'},
        {lead:'Three languages.', text:'The app works in English, French and Spanish for a diverse workforce.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/green-vision/app-dashboard.jpg', caption:'Task dashboard'},
      {src:'/images/work/green-vision/app-projects.jpg', caption:'Projects'},
      {src:'/images/work/green-vision/app-tasks.jpg', caption:'Tasks and invoices'},
      {src:'/images/work/green-vision/app-profile.jpg', caption:'Profile and language'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'From schedule to invoice.', description:'Screens built around the questions a cleaning business asks every day: what is next, who is on it and what is still to be paid. Contact details and street addresses are hidden in these images.'},
    deliveredTitle:'One system from clock-in to invoice.',
    ctaTitle:'Running crews in the field?',
    stats:[
      {value:'3', label:'Platforms: web portal, iOS and Android'},
      {value:'5', label:'Core modules: time, GPS, scheduling, timesheets, job costing'},
      {value:'3', label:'Languages: English, French and Spanish'},
      {value:'25+', label:'App releases on the App Store'}
    ],
    engagement:[
      {label:'Client', value:'Green Vision Cleansing, LLC'},
      {label:'Industry', value:'Field service / Residential cleaning'},
      {label:'Platforms', value:'Web, iOS, Android'},
      {label:'Services', value:'Mobile app development, custom software development, product design'}
    ],
    links:[
      {label:'Open the web portal', href:'https://kingdomrisingstar.com/greenvision/login'},
      {label:'Download on the App Store', href:'https://apps.apple.com/la/app/green-vision-cleansing2-0/id6479843416'},
      {label:'Get the app on Google Play', href:'https://play.google.com/store/apps/details?id=com.green.greencleansing'}
    ]
   }},
  {slug:'innent',name:'Innent',title:'Hotel booking platform for Canada and North America',category:'Travel & Hospitality',description:'Innent, a hotel booking platform that lets travellers search, compare and book stays across Canada and the US, with memberships that pay royalties and a portal for hotels to list their property.',tags:['Booking Platform','Web Application','TravelTech'],color:'#b55a1e',motif:'web',image:'/images/work/innent/cover-card.jpg',services:['custom-software-development','product-design','cloud-development'],challenge:'Travellers wanted transparent, all-in hotel prices and rewards that actually pay back, while independent hotels needed a direct channel beyond the big online travel agencies.',direction:'One booking platform that serves both sides: fast search and booking for guests, memberships that share earnings, and self-serve onboarding for properties.',
   caseStudy:{
    headline:'Hotel booking that pays you back.',
    intro:[
      'Innent is a travel booking platform from Innent Inc., a Canadian corporation. It brings hotel stays, group and personalised bookings, event venues and local attractions into one place, with featured destinations including Vancouver, Toronto, Montreal, Whistler, Victoria, Calgary, Ottawa, New York and Los Angeles.',
      'The brief was to build a booking experience that feels as familiar as the major travel sites, but with two differences: prices that always include taxes and fees, and a membership model that shares booking earnings with travellers and partners. The same platform also had to give hotels a simple way to join.'
    ],
    decision:'We designed Innent around the search bar. Destination, dates and travellers sit at the top of every page, so guests can start or refine a search from anywhere. Hotel inventory is pulled in through a live supplier API and presented with filters for price, star rating, Innent rating and amenities, and every price is shown per night with taxes and fees included. Around the booking engine we built the business model: three membership tiers, a Collaborative Earning Program that pays royalties on completed stays, CAD and USD pricing, and a property onboarding flow with its own sign-in.',
    built:[
      {heading:'Search and booking', link:{label:'innent.com', href:'https://innent.com/'}, items:[
        {lead:'Search from anywhere.', text:'Destination or hotel name, dates, rooms, adults and children with ages, on every page and every screen size.'},
        {lead:'Results that compare.', text:'Filters for price range, star rating, Innent rating, amenities and payment method, with list and grid views and sorting.'},
        {lead:'Honest prices.', text:'Average price per night with all taxes and fees included, free-cancellation badges and live availability.'},
        {lead:'Rich hotel pages.', text:'Photo galleries, star rating, address, amenities, rooms and member cashback on each property.'},
        {lead:'CAD and USD.', text:'A currency switcher for Canadian and US travellers.'}
      ]},
      {heading:'Memberships and partners', link:{label:'Memberships', href:'https://innent.com/membership'}, items:[
        {lead:'Three membership tiers.', text:'Flexi (free discounts), Corporate VIP and Elite, with royalties from 2.0% to 5.0% on completed stays.'},
        {lead:'Collaborative Earning Program.', text:'Members earn on bookings made with their code, paid as credit or cash, with referral codes at sign-up.'},
        {lead:'List your property.', text:'A structured onboarding form for hotel owners, with a separate property sign-in.'},
        {lead:'Beyond hotels.', text:'Smart Stay for pay-by-the-hour day use, group and personalised bookings, events and venues, and attractions.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/innent/web-home.jpg', caption:'Home and search'},
      {src:'/images/work/innent/web-hotels.jpg', caption:'Search results and filters'},
      {src:'/images/work/innent/web-detail.jpg', caption:'Hotel details'},
      {src:'/images/work/innent/web-membership.jpg', caption:'Membership tiers'},
      {src:'/images/work/innent/web-property.jpg', caption:'List your property'}
    ],
    galleryStyle:'browser',
    galleryHeading:{eyebrow:'Inside the platform', title:'From search to stay.', description:'Screens built around the questions a traveller asks: where can I stay, what will it really cost and what do I get back.'},
    deliveredTitle:'One platform for guests and hotels.',
    ctaTitle:'Building a booking or marketplace platform?',
    stats:[
      {value:'9', label:'Featured cities across Canada and the US'},
      {value:'3', label:'Membership tiers: Flexi, Corporate VIP and Elite'},
      {value:'5%', label:'Maximum royalty on completed stays'},
      {value:'2', label:'Currencies: CAD and USD'}
    ],
    engagement:[
      {label:'Client', value:'Innent Inc.'},
      {label:'Industry', value:'Travel & Hospitality / Hotel booking'},
      {label:'Platforms', value:'Web (desktop and mobile)'},
      {label:'Services', value:'Custom software development, product design, cloud development'}
    ],
    links:[
      {label:'Visit the website', href:'https://innent.com/'},
      {label:'See the memberships', href:'https://innent.com/membership'}
    ]
   }},
  {slug:'nyka',name:'Nyka Events',title:'Event management platform and attendee app for corporate travel events',category:'Events & MICE',description:'NYKALive, an event management web portal and iOS app for Nyka Events that gives every attendee their agenda, travel documents, updates and networking in one place.',tags:['Event Management','iOS App','Networking'],color:'#e0262f',motif:'nodes',image:'/images/work/nyka/cover-card.jpg',services:['mobile-app-development','custom-software-development','product-design'],challenge:'Corporate conferences and incentive trips involve hundreds of travellers, each with their own tickets, visas, hotels and schedules, usually shared over email and WhatsApp.',direction:'One event app per attendee, run from a web portal, that holds the agenda, the travel documents, the updates and the people for every event.',
   caseStudy:{
    headline:'Every event, every attendee, one app.',
    intro:[
      'Nyka Events Pvt. Ltd. is an Indian events company that runs corporate conferences, incentive trips and plant visits for clients in India and abroad, from annual conferences to group tours to Pattaya.',
      'Before NYKALive, each trip meant chasing attendees for documents and sending tickets, hotel confirmations and schedule changes one message at a time. Nyka needed a single place where organisers publish everything once and every traveller finds it on their phone.'
    ],
    decision:'We built NYKALive as two connected parts. Organisers manage events, attendees, documents and announcements from a secure web portal, and each attendee signs in to the iOS app to see only the events they are part of. Every event opens to an overview with dates, venue and a live map, and the app is organised around four tabs (Events, Connections, Messages and Profile), so the trip, the people and the paperwork are never more than one tap away.',
    built:[
      {heading:'The organiser portal', link:{label:'Web portal', href:'https://nykalive.com/nyka/login'}, items:[
        {lead:'Secure sign-in.', text:'A private portal for the Nyka team to run every event.'},
        {lead:'Events and agendas.', text:'Create events with banners, dates, venue, location and a full description.'},
        {lead:'Attendees and speakers.', text:'Manage who is invited to each event, with their roles and companies.'},
        {lead:'Documents and announcements.', text:'Upload each traveller’s tickets, insurance and hotel confirmations, and push updates to everyone at once.'}
      ]},
      {heading:'The attendee app: NYKALive for iPhone', link:{label:'App Store', href:'https://apps.apple.com/us/app/nykalive/id6535677009'}, items:[
        {lead:'My events.', text:'Every event an attendee is part of, each with a branded banner.'},
        {lead:'Event overview.', text:'Dates, venue, an embedded map with directions and a guide to the destination.'},
        {lead:'Travel documents.', text:'Onward tickets, insurance and hotel confirmations, ready to view or download.'},
        {lead:'Real-time updates.', text:'Searchable notifications with countdowns, surveys and calls to action.'},
        {lead:'Networking and chat.', text:'Browse attendees, send and accept connection requests, chat one to one, and share a personal QR code.'},
        {lead:'Profile and uploads.', text:'Edit your profile and upload your own documents, such as passports and visas.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/nyka/app-events.jpg', caption:'My events'},
      {src:'/images/work/nyka/app-overview.jpg', caption:'Event overview'},
      {src:'/images/work/nyka/app-notifications.jpg', caption:'Live updates'},
      {src:'/images/work/nyka/app-documents.jpg', caption:'Travel documents'}
    ],
    galleryHeading:{eyebrow:'Inside the app', title:'The whole trip in your pocket.', description:'Every screen answers a question an attendee asks on the road: where am I going, what is happening next and where are my tickets.'},
    deliveredTitle:'One app for the whole trip.',
    ctaTitle:'Running events or group travel?',
    stats:[
      {value:'2', label:'Connected parts: organiser portal and iOS app'},
      {value:'4', label:'App sections: Events, Connections, Messages, Profile'},
      {value:'3', label:'Travel documents per trip: ticket, insurance, hotel'},
      {value:'6', label:'App Store releases since launch in 2024'}
    ],
    engagement:[
      {label:'Client', value:'Nyka Events Pvt. Ltd.'},
      {label:'Industry', value:'Events, MICE & corporate travel'},
      {label:'Platforms', value:'Web, iOS'},
      {label:'Services', value:'Mobile app development, custom software development, product design'}
    ],
    links:[
      {label:'Open the organiser portal', href:'https://nykalive.com/nyka/login'},
      {label:'Download on the App Store', href:'https://apps.apple.com/us/app/nykalive/id6535677009'}
    ]
   }},
  {slug:'coaches-oasis',name:'Coaches Oasis',title:'Membership CMS and learning platform for coaches',category:'EdTech & Coaching',description:'Coaches Oasis, a membership CMS that gives coaches, educators and organisations a hosted website, course builder, client and lead management and multilingual learning, sold through tiered subscriptions.',tags:['Membership CMS','LMS','SaaS'],color:'#f2b632',motif:'web',image:'/images/work/coaches-oasis/cover-card.jpg',services:['custom-software-development','product-design','cloud-development'],challenge:'Independent coaches were stitching together a website builder, a course tool, an email service and a payment provider, and paying for each one separately.',direction:'One membership platform where a coach subscribes once and gets their website, courses, clients, communications and reporting in a single dashboard.',
   caseStudy:{
    headline:'Everything a coach needs, in one membership.',
    intro:[
      'Coaches Oasis is an AI-powered, multilingual learning platform based in Edison, New Jersey, and part of The Oasis Collective, an ecosystem that also includes Authors’ Oasis and Oasis Press. It serves coaches, consultants, educators, authors, NGOs and organisations.',
      'Its members needed more than a course tool. They needed a public website, a way to manage clients and leads, a course builder, automated communication and reports, all under one subscription and one login, and available in many languages.'
    ],
    decision:'We built Coaches Oasis as a membership content management system. A subscription unlocks a set of modules, and each tier adds more: Oasis Basic covers the essentials, Oasis Advantage adds course templates, sub-admin roles and gallery profiles, and Oasis Enterprise adds a private course catalogue with volume pricing. One login serves four roles (trainer, sub-admin, enterprise user and learner), and each sees its own dashboard. Every member also gets a public website at coachesoasis.com/YourName, so their brand and their courses live in the same place.',
    built:[
      {heading:'The membership CMS', link:{label:'coachesoasis.com', href:'https://coachesoasis.com/'}, items:[
        {lead:'Member’s hosted website.', text:'A public site for every active member at coachesoasis.com/YourName, managed from the dashboard.'},
        {lead:'Course builder and content management.', text:'Create, add and schedule courses with start and end dates; the number of courses follows the membership tier.'},
        {lead:'Clients and leads.', text:'Import contacts, connect email, lead generators and social accounts, and talk directly to site visitors.'},
        {lead:'Communication and reporting.', text:'Auto-responders, form templates, notifications and reports on members, learners and courses.'},
        {lead:'100+ languages.', text:'A language translator add-on for course videos, audio and PDF content.'}
      ]},
      {heading:'Memberships, roles and access', link:{label:'Membership plans', href:'https://coachesoasis.com/join-us'}, items:[
        {lead:'Three subscription tiers.', text:'Oasis Basic ($150 a month), Oasis Advantage ($240 a month) and Oasis Enterprise with custom pricing, billed monthly or yearly.'},
        {lead:'Plan comparison.', text:'A clear feature-by-feature table so members can see exactly what each tier includes.'},
        {lead:'Role-based login.', text:'One sign-in for trainers, sub-admins, enterprise users and learners, each with its own dashboard.'},
        {lead:'Built-in payments.', text:'A payment gateway and self-service password management for every member.'},
        {lead:'Accessible and secure.', text:'Accessibility tools on every page, plus dedicated security, compatibility and compliance support.'}
      ]}
    ],
    gallery:[
      {src:'/images/work/coaches-oasis/web-home.jpg', caption:'The Oasis Collective home'},
      {src:'/images/work/coaches-oasis/web-join.jpg', caption:'Subscription levels'},
      {src:'/images/work/coaches-oasis/web-joinplans.jpg', caption:'Plan comparison'},
      {src:'/images/work/coaches-oasis/web-course.jpg', caption:'Course builder'},
      {src:'/images/work/coaches-oasis/web-login.jpg', caption:'Role-based login'}
    ],
    galleryStyle:'browser',
    galleryHeading:{eyebrow:'Inside the platform', title:'One subscription, every tool.', description:'Screens built around the decisions a coach makes: which plan fits, what it includes and where to sign in.'},
    deliveredTitle:'One platform for the whole coaching business.',
    ctaTitle:'Building a membership or learning platform?',
    stats:[
      {value:'3', label:'Membership tiers: Basic, Advantage and Enterprise'},
      {value:'4', label:'User roles with their own dashboards'},
      {value:'100+', label:'Languages for course translation'},
      {value:'9', label:'Platform feature modules'}
    ],
    engagement:[
      {label:'Client', value:'Coaches Oasis (The Oasis Collective)'},
      {label:'Industry', value:'EdTech / Coaching & training'},
      {label:'Platforms', value:'Web (desktop and mobile)'},
      {label:'Services', value:'Custom software development, product design, cloud development'}
    ],
    links:[
      {label:'Visit the website', href:'https://coachesoasis.com/'},
      {label:'See the membership plans', href:'https://coachesoasis.com/join-us'}
    ]
   }}
];
// Homepage "Selected Services" carousel. Each card links to its service page (not to Work).
export type FeaturedService = { slug: string; title: string; category: string; tags: string[]; motif: Project['motif'] };
export const featuredServices: FeaturedService[] = [
  { slug: 'ai-machine-learning', title: 'AI & Machine Learning', category: 'AI & ML', tags: ['Artificial Intelligence', 'Machine Learning', 'Automation'], motif: 'layers' },
  { slug: 'custom-software-development', title: 'Custom Software Development', category: 'Software', tags: ['Web Application', 'Custom Platforms', 'Devops'], motif: 'orbit' },
  { slug: 'mobile-app-development', title: 'Mobile Application Development', category: 'Mobile', tags: ['iOS & Android', 'React Native', 'Flutter'], motif: 'nodes' },
  { slug: 'performance-marketing', title: 'Performance Marketing', category: 'Marketing', tags: ['AEO & SEO', 'Paid Ads', 'Social Media'], motif: 'grid' },
  { slug: 'product-design', title: 'Product Design', category: 'Design', tags: ['UX Research', 'UI Design', 'Prototyping'], motif: 'wave' },
];

export const problems = [
  {title:'AI is everywhere, but not inside the workflow.',description:'Turn scattered experiments into useful, governed AI that works with your information and the way your team operates.',service:'ai-machine-learning'},
  {title:"Our systems don’t talk to each other.",description:'Connect tools and processes through reliable integrations. Remove repeated entry and make the handoffs visible.',service:'custom-software-development'},
  {title:'We need a product, not another prototype.',description:'Give the idea a clear product direction, a dependable architecture and a practical path into daily use.',service:'product-design'},
  {title:'People can’t find us online.',description:'Build visibility across search, AI answers and social, then turn that attention into measurable enquiries and sales.',service:'performance-marketing'},
  {title:'Our data exists. Decisions are still manual.',description:'Connect fragmented information to consistent definitions and decision-ready reporting.',service:'data-analytics'},
  {title:'We need stronger technology leadership.',description:'Bring business context, technical direction and delivery ownership together without building every capability in-house.',service:'custom-software-development'},
  {title:'Something is blocking growth.',description:'Start with what you can see. We help untangle the systems, capacity and decisions standing between your business and its next stage.',service:'cloud-development'}
];
export const process = [
  {title:'Understand before building.',description:'Listen to the people doing the work. Map the systems, constraints and exceptions before recommending a solution.',output:'A shared understanding of the problem.'},
  {title:'Strategy before execution.',description:'Choose the outcomes that matter. Make priorities, assumptions and architectural tradeoffs explicit.',output:'A direction everyone can act on.'},
  {title:'Build with context.',description:'Connect design and engineering to real workflows. Deliver in useful increments and test the assumptions early.',output:'Working software, continuously.'},
  {title:'Keep the work visible.',description:'Share decisions, demonstrations and risks as the project moves. A clear view of progress makes better decisions possible.',output:'Clarity throughout the engagement.'},
  {title:'Build for ownership.',description:'Keep source, infrastructure and knowledge under your control. Document the decisions behind the system.',output:'Capability your business owns.'},
  {title:'Launch is not the finish line.',description:'Plan adoption, monitoring and recovery before release. Use what happens in production to guide what happens next.',output:'A system that can keep improving.'}
];
export const navigation = [{to:'/work',label:'Work'},{to:'/experience',label:'Experience'},{to:'/about',label:'About'}];

// Homepage testimonials. Replace these placeholders with real, approved client quotes before launch.
// `photo` is optional: put the image in public/images/ and use a path like '/images/client-name.jpg'.
// Without a photo, the card shows the person's initials.
export type Testimonial = { name:string; role:string; quote:string; context:string; photo?:string };
export const testimonials: Testimonial[] = [
  { photo:'/images/bob-jane.png', name:'Bob Tomes & Jane Warren', role:'16 September, 2026.', quote:'We have worked with the team at Bizhawkz for 18 months. They have been professional, knowledgeable, speedy and provided very good value for money. I have enjoyed interacting with them and working through approaches and solutions together. We have 6 active WordPress sites and they have handled them all (and our changing priorities and directions!) with accuracy and skill.', context:'Website building platform scaling product development against a growing backlog.' },
  { photo:'/images/susan.png', name:'Susan Kullman', role:'Founder and owner of Intentional Wellness and Yoga', quote:'I have been working with Bizhawkz Team for almost a year now and I am very pleased. Their team have helped me create my entire website and numerous marketing materials. My Manager is extremely professional and personable. While I have worked with other companies in India, none compare to Bizhawkz Team. They are timely, creative and easy to work with. I continue to enjoy my experience. I highly recommend them.', context:'Real-time logistics network managing high-volume dispatch and routing.' },
  { photo:'/images/scott.png', name:'M Scott Parisi', role:'CHA President of Energy Solutions', quote:'I have been utilizing the amazing services of Bizhawkz for over 6 months and they have been incredible. My new business what not be going as nearly well as it is without them.', context:'Multi-office financial services firm consolidating reporting across branches.' },
  { photo:'/images/jean.png', name:'Jean Adrienne', role:'Developer of the InnerSpeak', quote:'My experience with Bizhawkz has been outstanding. These folks are fast and accurate with their work. They meet or exceed every commitment, and they continually exceed my expectations of them! I am thrilled to have them as my virtual assistants and web development partners!', context:'Enterprise retail platform modernizing backend systems.' },
];
