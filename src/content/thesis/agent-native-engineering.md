---
visibility: public
title: "Agent-Native Engineering Principles"
order: 2
category: engineering_principle
statusBadge: "Active Engineering Standard"
summary: "Modular harness governance (AGENTS.md + SKILL.md), Zig 0.17.1+ as a mechanical compiler auditor for agent-generated low-level code, and synchronized dual-surface web architecture."
tags:
  - "AGENTS.md"
  - "SKILL.md"
  - "Zig 0.17.1+"
  - "Dual-Surface Web"
  - "Reducer Mindset"
---

### 1. Modular Harness Governance (`AGENTS.md` + `SKILL.md`)

Reliable AI-assisted engineering depends on explicit governance hierarchies rather than ad-hoc prompting. Repository-local `./AGENTS.md` contracts enforce architecture invariants, privacy boundaries, and verification gates, while domain-specific `SKILL.md` modules inject deterministic execution protocols on demand.

### 2. Zig 0.17.1+ as a Mechanical Auditor

For greenfield low-level and high-performance systems, **Zig 0.17.1+** acts as a strict mechanical auditor over 100% agent-generated code—requiring explicit allocators, mandatory error handling, bounds-checked slices, and leak-checked unit tests so compiler discipline complements behavioral QA.

### 3. Dual-Surface Web Design (Live Proof of Concept)

Modern technical web surfaces serve two first-class readers simultaneously: **humans** scanning semantic HTML/CSS in under ten seconds, and **automated research/recruiting LLM agents** ingesting structured artifacts (`/llms.txt`, `/llms-full.txt`, `/api/profile.json`, `/api/projects.json`, and `Schema.org` JSON-LD). Compiling both surfaces from one Fail-Closed Astro Content Collection guarantees zero drift between human prose and machine-readable metadata.
