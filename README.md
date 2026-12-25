# Yashwanth G. — Developer Portfolio

A dark-first, interactive personal developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Verified GitHub Research**: Every project entry distinguishes verified repository contents (`SpendMate`, `ShopSmart`, `Smartstack-impactx`, `SMARTSTACK`) from hackathon concepts (`AURA`, `Meetpu`) and transparently lists empty/inaccessible repositories (`Boblock`, `bOBBY`, `fallenhack`, `UNO-`).
- **Interactive Developer Workspace (Hero)**: Switchable real code snippets from `SpendMate`, `ShopSmart`, and `Smartstack-impactx`, paired with a controlled boot-sequence terminal.
- **Featured Case Study Modals**: Problem/solution breakdown, clickable interactive architecture diagrams, verified code excerpts, feature lists, challenges, and direct GitHub links.
- **Interactive Portfolio CLI**: Run commands (`help`, `about`, `projects`, `skills`, `experience`, `github`, `contact`, `resume`, `theme`, `clear`) with keyboard history navigation (`↑` / `↓`).
- **Technology Constellation**: Interactive SVG skill graph connecting verified tools across categories with project cross-links (no fake percentage bars).
- **Live GitHub Activity**: Fetches `Yashwanth-1140` public data from the GitHub REST API with 30-minute `localStorage` caching, rate-limit handling, and a verified static snapshot fallback.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Keyboard-accessible quick navigation, project launcher, resume trigger, and theme switcher.
- **Print-Ready Resume Viewer**: View cleanly typeset resume data sourced from `src/data/`, export `.txt`, or click **Print / Save PDF** for an A4 PDF generated via browser print styles.
- **Honest Contact Form**: Full validation, honeypot spam protection, optional live POST endpoint integration, and transparent `mailto:` + clipboard handoff when no server endpoint is configured.

## Customizing Editable Placeholders

Open [`src/data/profile.ts`](src/data/profile.ts) to update:

1. `email` and set `emailConfigured: true`
2. `linkedinUrl` and set `linkedinConfigured: true`
3. `education` (`degree`, `institution`, `period`, `note`) and set `isPlaceholder: false`
4. `contactFormEndpoint` (optional Formspree or Web3Forms POST URL for direct form submission without a custom backend)

## Development Commands

```bash
npm install
npm run dev       # Start local dev server
npm run typecheck # Run TypeScript check
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build locally
```
