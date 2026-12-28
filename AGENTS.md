---
id: portfolio_web_agents_contract
type: repo_governance_contract
version: 1.1
status: active
owner: der_tab
visibility: public
tags: [agents_md, portfolio_web, web_astro_ts, fail_closed, agent_native]
last_update: 2026-12-28
---

# Repository Agent Contract — `portfolio-web`

## 1. Governance Hierarchy & Skill Binding

* **Inherits:** The sovereign global agent governance contract and system topology standards.
* **Canonical Project ID:** `portfolio_web` (public static web execution repository).
* **Mandatory Skill:** All UI, schema, CSS, and agent-surface work MUST follow the `web-astro-ts` skill standard.
* **Language Policy:** All code, schemas, comments, commit messages, documentation, and site copy MUST be written in clear, dry technical English.

---

## 2. Single Source of Truth & 100% Defensibility Gate

* **Copy Authority:** Verified facts, positioning, and project narratives derive strictly from the external private content manifest (read-only input outside this repository).
* **Zero Fabricated Claims:** Never invent metrics, deployments, URLs, raw automated test counts, or employer details. Every published figure must trace directly to verified source specifications.
* **Zero Placeholder Leakage:** Production builds (`dist/`) must contain zero `lorem ipsum`, `TBD`, or dead placeholder links.
* **Public Hygiene & IP Firewall:** Strictly exclude employer source code, proprietary schemas, client legal names/RFCs, financial figures, private repositories, credentials, local OS paths, and personal phone numbers (phone is reserved exclusively for the private CV).

---

## 3. Architecture & Technical Standards

* **Framework:** Astro static output (`output: 'static'`), **0 KB client JS** by default. Zero WebGL/Three.js islands unless explicitly scoped in a dedicated milestone.
* **Strict TypeScript:** Extend `astro/tsconfigs/strict` with `noUncheckedIndexedAccess: true`. Zero `any` types anywhere in `src/`.
* **Modern Native CSS:** Use CSS Custom Properties (`src/styles/tokens.css`), CSS Grid/Flexbox, `clamp()`, self-hosted `@fontsource` editorial typography, and `prefers-reduced-motion` safeguards. Zero CSS framework bloat.
* **Dual-Surface Synchronization:** Human UI (`/`, `/projects/[slug]`, `/thesis`), structured JSON-LD (`Person`, `WebSite`, `SoftwareSourceCode`), and Agent-Native static surfaces (`/llms.txt`, `/llms-full.txt`, `/api/profile.json`, `/api/projects.json`) MUST derive deterministically from `src/content/` so human and machine surfaces never drift.

---

## 4. Fail-Closed Privacy Gate (`src/content/config.ts`)

* Every Astro Content Collection in `src/content/config.ts` MUST enforce:
  ```ts
  visibility: z.literal('public')
  ```
* Any content entry missing `visibility` or declaring `visibility: private` MUST fail Zod validation and abort `npm run build` with a non-zero exit code.
* Never weaken this schema to permissive defaults or silent filtering without explicit architectural review from the repository owner.

---

## 5. Folder Boundaries

* `public/` — Static public assets (`CV_Mauricio_Santamaria_Lango.pdf`, `robots.txt`, `_headers`).
* `src/content/` — Typed Markdown/JSON collections (`config.ts`, `projects/`, `profile/`, `thesis/`).
* `src/layouts/` — Semantic HTML5 base layouts with metadata, Open Graph, and JSON-LD.
* `src/components/` — Reusable Zero-JS Astro UI components and static SVG architecture diagrams.
* `src/pages/` — Human routes (`/`, `/projects/[slug]`, `/thesis`) and static Agent-Native endpoints (`llms.txt.ts`, `llms-full.txt.ts`, `api/*.json.ts`).
* `src/styles/` — Design tokens (`tokens.css`) and global editorial styles (`global.css`).
* `src/lib/` — Strict TypeScript accessors, JSON-LD builders, and `llms.txt` formatters.

---

## 6. Mandatory Verification Gates

Before committing or promoting any change:
1. `npx astro check` exits `0` with `0` errors and `0` warnings.
2. **Fail-Closed Negative Test:** Placing a temporary entry with `visibility: private` in `src/content/` MUST cause `npm run build` to fail on Zod validation (remove the temporary entry immediately afterward).
3. `npm run build` exits `0` with `0` client-side `<script>` tags and generates valid `dist/index.html`, `dist/llms.txt`, `dist/llms-full.txt`, `dist/api/profile.json`, and `dist/api/projects.json`.
4. Do NOT push to remote, deploy, or modify external governance roadmaps unless explicitly instructed.
