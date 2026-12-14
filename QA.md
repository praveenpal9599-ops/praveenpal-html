# Verification — 7 October 2026

- TypeScript strict check: passed.
- Vite production build: passed.
- Static prerender: 22 content pages plus 404. Every generated page has one H1 and canonical metadata.
- Home layout checked at 1440, 1280, 1024, 768, 390 and 375 pixels.
- Approach, contact, custom software service and work layouts checked at 1440, 1280, 1024, 768 and 390 pixels with no horizontal page overflow.
- All eight service pages and the main/company/legal routes checked in the mobile browser: one H1, correct title and canonical, no page overflow after repairs.
- Desktop Services menu opened and closed with Escape.
- Mobile menu opened, Services expanded, Escape closed it, body scrolling restored and focus returned to the trigger.
- Work filter narrowed FinTech to one card; the card opened Income Planning detail.
- Empty contact submission showed six required-field errors and focused Name.
- Valid preview form produced the disclosed draft state; no external inquiry was sent.
- Browser logs inspected during route checks: no application errors observed.
- Desktop/mobile home screenshots saved under `artifacts/` (excluded from publication).

Repairs made during visual QA: mobile hero word spacing; Approach SVG width overflow.

Limits: no contact endpoint was supplied, so real server delivery and live failure handling remain unverified. Lighthouse targets have not been measured. Official legal details and company evidence require supplied, approved content.
