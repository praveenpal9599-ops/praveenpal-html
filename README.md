# Bizhawkz React website

A complete React corporate website following the reference site's dark editorial layout and the supplied Bizhawkz requirements. Branding, copy and abstract illustrations are original. No reference-site assets or client claims are reused.

## Run locally

Requires Node.js 22.12+ and pnpm 11.19.0.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. In this workspace, the bundled pnpm can also be invoked directly:

```powershell
node 'C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.mjs' dev
```

## Build for production

```sh
pnpm build
pnpm preview
```

The build type-checks the application, bundles it with Vite and prerenders every content route into `dist/`. Static output includes per-page titles, descriptions, canonical and Open Graph metadata, a sitemap, robots.txt and a 404 page. Preview serves the production output. Hosts must support directory index pages and an SPA fallback for unknown paths; `_redirects` is included for compatible hosts.

## Technologies

React 19, Vite 7, TypeScript 5, React Router 7, Framer Motion, Lucide React, custom responsive CSS. Manrope and Inter fonts are bundled locally. Abstract visuals use original SVG compositions with CSS motion, so no external images or font calls are required.

## Project structure

```text
src/
  api/contact.ts             Inquiry API adapter and local draft export
  components/                Header, Footer, primitives, cards, visuals, SEO
  data/site.ts               Typed service, project and process content
  layouts/Layout.tsx         Shared page layout and route focus management
  pages/                     Home, Solve, Work, Approach, About, Contact,
                             ServiceDetail, ProjectDetail, Legal, NotFound
  styles/global.css          Responsive design system and motion
  App.tsx                    Lazy page routes
  main.tsx                   Browser entry
  entry-server.tsx           Build-time rendering
scripts/prerender.mjs         Static route generation
public/                      Favicon and social visual
```

## Routes

`/`, `/what-we-solve`, `/work`, `/approach`, `/about`, `/contact`, `/privacy`, `/terms`, `/cookies`.

Eight service routes:

- `/services/ai-machine-learning`
- `/services/custom-software-development`
- `/services/mobile-app-development`
- `/services/product-design`
- `/services/cloud-development`
- `/services/devops`
- `/services/data-analytics`
- `/services/software-modernization`

Five project-theme routes:

- `/work/royal-globall`
- `/work/income-planning`
- `/work/you-me`
- `/work/gamespotx`
- `/work/lyncwyze`

Compatibility redirects: `/case-studies` → `/work`, `/how-we-work` → `/approach`, `/cookie-policy` → `/cookies`. Unknown paths render the 404 page.

## Inquiry integration

Copy `.env.example` to `.env.local` and supply verified configuration. Rebuild after changes.

- `VITE_SITE_URL`: canonical deployment origin.
- `VITE_CONTACT_ENDPOINT`: POST endpoint accepting the JSON inquiry below.
- `VITE_CONTACT_EMAIL`: official public email.
- `VITE_LINKEDIN_URL`: official public LinkedIn page.

```json
{
  "name": "Example Person",
  "email": "person@example.com",
  "company": "Example Company",
  "role": "Product lead",
  "phone": "",
  "interest": "Build a new product",
  "context": "A description of the business challenge.",
  "consent": true
}
```

The endpoint must return a successful HTTP response only after accepting the inquiry. Non-success responses show an error while retaining the fields; requests time out after 15 seconds. Without an endpoint, validation prepares a local draft and offers a JSON download. It never displays a false submission confirmation. No inquiry information is stored in browser storage.

The backend is not supplied: add server-side validation, rate limiting, abuse protection, storage/email delivery and the appropriate privacy handling before enabling public submissions. A demo backend is intentionally not substituted for real delivery.

## Content still needed

Approved client logos, verified testimonials, team and leadership profiles, actual project screenshots, confirmed project scope and results, official business email/LinkedIn and reviewed legal entity/contact details. Project names are themes provided in the requirements document; they are not represented as verified completed engagements. Technologies on service pages illustrate possible tools, rather than claiming certification or partnerships.

The legal pages are clearly labeled drafts for review. The application sets no cookies or analytics trackers; private hosting may manage its own authentication.

## Assumptions

- The live reference's page hierarchy and editorial design guide the UI; Bizhawkz's red accent and content requirements guide the branding.
- The document's route list adds About and uses five original project themes in place of the reference's portfolio.
- No company logo, approved client evidence or submission backend was provided.
- A private hosted preview is appropriate until real business content and inquiry delivery are configured.
- Lighthouse scores are targets, not measured guarantees.

## Accessibility and performance

Keyboard-operated service navigation, mobile dialog focus trap, Escape to close, route focus management, skip link, native details accordions, labeled form controls and errors, reduced-motion support, code-split internal pages, local fonts and static prerendering. Responsive breakpoints cover mobile, tablet and desktop. Native SVG graphics avoid missing-image states and layout shifts.
