# Deck — AI Agent Control Center

A Next.js (App Router) homepage for an AI agent product: glass console
design, an animated ambient background, an "Action Dock" of glowing
quick-launch buttons (chat, voice, file/image upload, history, favorites),
a recommendations + activity + analytics bento dashboard, and a connected
tools rail. Fully responsive down to mobile, keyboard-focus visible,
and respects `prefers-reduced-motion`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.js      — root layout, Google Fonts, metadata
  page.js         — homepage composition + shared state
  globals.css     — design tokens, glass/aurora system, all styling
components/
  TopBar.js         — sticky header, notifications dropdown
  Hero.js           — headline + live status readout
  ActionDock.js      — signature glass action buttons
  ChatDrawer.js      — slide-in chat panel (mock AI replies)
  Dashboard.js       — recommendations, history/favorites, chart, badges
  IntegrationsRail.js — connected tools chip rail
  Footer.js
```

The chat replies, recommendations, history and analytics are static mock
data — wire them up to your real agent backend / API routes when ready.
