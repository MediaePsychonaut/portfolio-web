---
visibility: public
title: "MusAI"
order: 3
statusBadge: "Hackathon Deliverable (Mar 2026) | Source: Public Repo + Demo"
sourceVisibility: public_repo
context: "Submitted to the Google Gemini API Developer Competition (March 2026) after an 83-hour sprint."
summary: "Android-first real-time musical practice application combining a native low-latency C++ (Google Oboe) audio engine, local FFT tuner, and live bidirectional Gemini Multimodal Live API tool calling."
metrics:
  - "83-hour hackathon sprint (Mar 2026)"
  - "Native low-latency C++ (Google Oboe) metronome/drone engine"
  - "Local FFT tuner + Gemini Multimodal Live API tool calling"
  - "3 orchestrated AI agent chats (Director, Code, QA)"
stack:
  - "C++"
  - "Google Oboe"
  - "FFT DSP"
  - "Android"
  - "Gemini Multimodal Live API"
highlights:
  - name: "Low-Latency Native Audio Engine"
    summary: "Android-first real-time musical practice engine pairing a C++ (Google Oboe) metronome/drone synthesizer with a local FFT pitch tuner."
  - name: "Multimodal Live Tool Calling"
    summary: "Live bidirectional connection to the Gemini Multimodal Live API with tool calling; live conversational stability remained experimental within the 83-hour constraint."
  - name: "Origin of Agentic Governance"
    summary: "Manually coordinating 3 separate AI agent roles (Director, Code, QA) exposed context drift and protocol friction, directly motivating structured AGENTS.md contracts, modular SKILL.md specs, and LatiCore."
repoUrl: "https://github.com/MediaePsychonaut/musai-live-muse/tree/main/docs"
artifactsNote: "Public technical documentation and architecture specs are live in the GitHub repository above."
---

## Competition Context

Submitted to the **Google Gemini API Developer Competition** (March 2026) following an **83-hour sprint**.

## Working Architecture & Honest Scope

- **Native Real-Time DSP:** Built an Android-first musical practice application powered by a native low-latency **C++ (Google Oboe)** metronome and drone engine paired with a local **FFT tuner**.
- **Bidirectional AI Integration:** Connected the audio practice loop to the **Gemini Multimodal Live API** with live tool calling.
- **Explicit Scope Boundary:** Live conversational stability remained experimental due to the 83-hour sprint constraint and is documented honestly rather than overstated.

## Why It Matters — Origin of Agentic Governance

MusAI was built by manually orchestrating **3 separate AI agent chats** acting as **Director**, **Code**, and **QA**. Experiencing context loss, schema drift, and handoff friction firsthand directly catalyzed the architectural shift toward structured `AGENTS.md` contracts, modular `SKILL.md` execution protocols, and the **LatiCore** context engine.
