# portfolio-web

Dual-Surface (**Human + Agent-Native**) static engineering portfolio for **Mauricio Santamaría Lango** (*Der Tab*), built with **Astro**, **strict TypeScript**, and **modern native CSS** with **0 KB client-side JavaScript**.

## Architecture

Every human page and machine-readable endpoint is compiled deterministically at build time from a single typed source of truth (`src/content/`), guaranteeing zero drift between visual copy and automated agent feeds.

| Surface | Output Routes | Notes |
| :--- | :--- | :--- |
| **Human UI** | `/`, `/projects/[slug]/`, `/thesis/` | Semantic HTML5, native CSS custom properties, self-hosted editorial typography (`Source Serif 4`, `IBM Plex Sans`, `JetBrains Mono`), `0 KB` client JS. |
| **Agent Discovery** | `/llms.txt`, `/llms-full.txt` | Plain-text Markdown site manifest and complete public technical dossier (`Content-Type: text/plain; charset=utf-8`). |
| **Agent Data** | `/api/profile.json`, `/api/projects.json` | Static, read-only JSON representations compiled directly from Astro Content Collections. |
| **Structured Metadata** | `Schema.org` JSON-LD (`Person`, `WebSite`, `SoftwareSourceCode` / `SoftwareApplication`) | Embedded in `<head>` across all HTML routes. |
| **Direct Resume** | `/CV_Mauricio_Santamaria_Lango.pdf` | Static PDF served directly from `public/`. |

## Fail-Closed Privacy Gate

All content collections declared in [`src/content/config.ts`](src/content/config.ts) enforce a strict Zod literal schema:

```ts
visibility: z.literal('public')
```

Any entry missing `visibility` or declaring `visibility: private` aborts `npm run build` during schema validation before emitting `dist/`. Private notes, client legal names, credentials, and raw operational artifacts cannot compile into public output.

## Repository Layout

```text
public/
  CV_Mauricio_Santamaria_Lango.pdf
  _headers
  robots.txt
src/
  components/   # Zero-JS Astro UI components & static SVG diagrams
  content/      # Fail-Closed Astro Content Collections (profile, projects, thesis)
  layouts/      # Semantic BaseLayout with metadata, fonts, and JSON-LD
  lib/          # Strict TypeScript content accessors & llms.txt formatters
  pages/        # Human routes and static Agent-Native route handlers
  styles/       # Obsidian-crimson design tokens & native editorial CSS
```

## Local Development & Verification

Requires **Node.js >= 22**.

```bash
npm install

# TypeScript & Astro template diagnostics (must exit 0 with 0 errors/warnings)
npx astro check

# Static production build into dist/
npm run build

# Local preview of the production static output
npm run preview -- --host 127.0.0.1 --port 4321
```

## Static Deployment Target (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Static hosting hygiene:** `public/_headers` sets security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) and explicit UTF-8 `text/plain` headers for `/llms.txt` and `/llms-full.txt`; `public/robots.txt` enables crawling and advertises agent endpoints.
