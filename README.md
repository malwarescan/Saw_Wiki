# The Founder Domain Playbook

**Static, crawlable wiki** for startup domain strategy — full HTML in source (no client-only React shell in production).

Wiki base: **https://www.your-website.com**  
Commercial provider: **Saw.com** (`https://saw.com/#organization`)

## Build (production)

```bash
npm install
npm run build
```

Output: `dist/` with pre-rendered HTML per route:

- `/` — home with H1, body copy, internal links, inline JSON-LD
- `/wiki/{topic}/` — 14 topic pages with FAQs in HTML
- `/entities/{slug}/` — concept entities
- `/audience/{slug}/` — audience entities
- `schema.jsonld`, `entity.json`, `facts.json`, `llms.txt`, `agents.txt`

## Run locally

```bash
npm run dev
```

Serves `dist/` at http://localhost:3000 — **View Source** shows real content (not `<div id="root"></div>`).

## QA crawlability

```bash
npm run build
curl -s dist/index.html | head -80
```

Confirm:

- `<h1>` present
- Internal `<a href="/wiki/...">` links
- `<script type="application/ld+json">` inline
- FAQ text in HTML
- No `/@vite/client`, `/@react-refresh`, or `/src/main.tsx`

## Legacy React SPA (optional)

Interactive prototype (not used for production SEO build):

```bash
npm run dev:spa
```
