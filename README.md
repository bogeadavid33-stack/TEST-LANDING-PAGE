# Commerit — Landing Page

Marketing landing page for Commerit, an AI implementation company.

Built with [Vite](https://vitejs.dev), [React](https://react.dev) and
[Tailwind CSS v4](https://tailwindcss.com). No backend, database or
authentication — it's a fully static site.

## Local development

```bash
npm install
npm run dev        # dev server with hot reload → http://localhost:5173
```

## Production build & preview

```bash
npm run build      # outputs static files to dist/
npm run start      # serves dist/ via server.js → http://localhost:4173 (respects $PORT)
```

## Deploying to Railway

The repo is ready for Railway out of the box (`railway.json` is included):

1. Create a new Railway project and point it at this repository.
2. Railway (Nixpacks) detects Node, runs `npm run build`, then starts the
   site with `npm run start` (`server.js`, a zero-dependency static server),
   which serves the `dist/` folder on the `$PORT` Railway provides.

No environment variables are required.

## Placeholders to replace before launch

All placeholder links live in one file: [`src/siteConfig.js`](src/siteConfig.js)

- `bookingUrl` — currently scrolls to the final CTA section; point it at your
  real scheduling link (Calendly, Cal.com, …).
- `linkedinUrl` — the real Commerit LinkedIn page.
- `contactEmail` — the real contact email address.

## Project structure

```
index.html              # entry HTML, meta tags
server.js               # zero-dependency static server for production
src/
  main.jsx              # React entry point (also loads the Inter font)
  index.css             # Tailwind theme tokens + global styles
  siteConfig.js         # links, contact details, nav items (placeholders here)
  App.jsx               # page composition
  components/
    ui.jsx              # shared primitives: Container, Button, Reveal, Eyebrow
    Navbar.jsx          # fixed nav + mobile menu
    Hero.jsx            # headline, CTAs, credibility line
    Problem.jsx         # positioning section
    WhatWeBuild.jsx     # solution category cards
    HowItWorks.jsx      # 3-step process
    UseCases.jsx        # example implementations
    Results.jsx         # stats / credibility
    WhoWeWorkWith.jsx   # ideal client profiles
    FinalCta.jsx        # closing CTA
    Footer.jsx
```
