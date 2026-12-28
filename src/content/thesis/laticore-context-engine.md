---
visibility: public
title: "LatiCore — Sovereign Context Engine & Decision System of Record"
order: 1
category: flagship_build
statusBadge: "Active Build — v2 MVP & Public MCP"
summary: "Sovereign Context Engineering engine and Decision System of Record unified on a single SQLite 3 (WAL) database with graph indexing, hybrid search, decision_traces, and schema-level Fail-Closed privacy."
tags:
  - "Context Engineering"
  - "SQLite 3 (WAL)"
  - "Fail-Closed Privacy"
  - "MCP"
  - "Decision Traces"
phaseHook: "Phase 1.1 Reserved Hook: Public read-only MCP server backed by public_lattice.db."
---

### Core Architecture

**LatiCore** is a sovereign Context Engineering engine and **Decision System of Record** consolidated onto a single **SQLite 3 (WAL)** database. Rather than fragmenting operational knowledge across opaque SaaS vector stores, it unifies:

- **Knowledge Graph & Hybrid Search:** Deterministic graph relationships combined with hybrid retrieval over versioned technical specifications.
- **Decision Traces (`decision_traces`):** Structured architectural judgment records enabling offline *Hill Climbing* on engineering decisions over time.
- **Schema-Level Fail-Closed Privacy:** Every node enforces `visibility: private | public` at the schema boundary so private specifications and sanitized operational notes can never leak into public exports.

### Phase 1.1 — Public Read-Only MCP Surface

This portfolio reserves an agent-discovery hook in `/llms.txt` for the upcoming **Phase 1.1 public read-only MCP server** (`public_lattice.db`), allowing external developer agents and technical evaluators to query verified public architectural nodes directly.
