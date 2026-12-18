# Portfolio Deployment Report

**Date:** 2026-12-18  
**Portfolio:** https://samarthdarak24-cpu.github.io/portfolio/  
**Scope:** All 19 unique portfolio project cards and their source repositories.

## Executive summary

| Classification | Count |
|---|---:|
| LIVE | 13 |
| NEEDS DEPLOYMENT | 0 |
| DEPLOYMENT FAILED | 0 |
| BLOCKED | 4 |
| NOT DEPLOYABLE | 2 |

Six deployments were already verified in the previous deployment audit. Four additional applications were deployed and verified in the first pass, and a follow-up re-audit of every remaining project found two more with documented demo/fallback modes that could be exposed publicly. No project was left in `NEEDS DEPLOYMENT` or `DEPLOYMENT FAILED`; projects that could not be exposed publicly are explained below with the exact blocker.

## Deployment matrix

| Project | GitHub Repository | Hosting Platform | Live URL | Status |
|---|---|---|---|---|
| AIGuard | [trident](https://github.com/samarthdarak24-cpu/trident) | Render static + Docker web service + PostgreSQL | https://aiguard-web-gw5v.onrender.com | LIVE |
| KisanNexus | [edi-sem-project](https://github.com/samarthdarak24-cpu/edi-sem-project) | — | — | BLOCKED |
| TrustDrive | [we-duo](https://github.com/samarthdarak24-cpu/we-duo) | Render Docker web service | https://we-duo-65t8.onrender.com | LIVE |
| AI Micro Learning | [mobile-app](https://github.com/samarthdarak24-cpu/mobile-app) | — | — | NOT DEPLOYABLE |
| JewelFit | [jwelleryfit](https://github.com/samarthdarak24-cpu/jwelleryfit) | — | — | BLOCKED |
| SnackShield | [snackshield](https://github.com/samarthdarak24-cpu/snackshield) | — | — | BLOCKED |
| ProofTrace | [verify-ai-blockchain-cp](https://github.com/samarthdarak24-cpu/verify-ai-blockchain-cp) | WorkBuddy Sites static app | https://prooftrace-web.onrender.com | LIVE |
| Precedent | [codex48](https://github.com/samarthdarak24-cpu/codex48) | Render static + API web service | https://precedent-web.onrender.com | LIVE |
| Signalpost Workspace | [company-inteligence-platform](https://github.com/samarthdarak24-cpu/company-inteligence-platform) | WorkBuddy Sites Node.js HTTP service (in-memory demo mode) | https://signalpost-workspace.onrender.com | LIVE |
| GridHeal: Recovery Lab | [energy-simulation](https://github.com/samarthdarak24-cpu/energy-simulation) | Render static + API web service | https://gridheal-frontend.onrender.com | LIVE |
| DocuTrace | [document-verification](https://github.com/samarthdarak24-cpu/document-verification) | WorkBuddy Sites Python HTTP service | https://docutrace-jf7q.onrender.com | LIVE |
| Signalpost Evidence Engine | [Signalpost-Build-An-Agent-That-Finds-Company-Information](https://github.com/samarthdarak24-cpu/Signalpost-Build-An-Agent-That-Finds-Company-Information) | WorkBuddy Sites Python HTTP service | https://signalpost-evidence-engine.onrender.com | LIVE |
| Heirloom | [heirlooms](https://github.com/samarthdarak24-cpu/heirlooms) | — | — | BLOCKED |
| LostLink AI | [1stsolo-hackathon](https://github.com/samarthdarak24-cpu/1stsolo-hackathon) | Render static web service | https://onestsolo-hackathon-1frontend.onrender.com | LIVE |
| OnionSure Quality | [1st-problem](https://github.com/samarthdarak24-cpu/1st-problem) | WorkBuddy Sites Python HTTP service (simulated detection fallback) | https://onionsure-quality.onrender.com | LIVE |
| Kolam AI | [1clg-kolam](https://github.com/samarthdarak24-cpu/1clg-kolam) | WorkBuddy Sites static web page | https://kolam-ai-gt73.onrender.com | LIVE |
| Shelter Design Studio | [second-problem-statement](https://github.com/samarthdarak24-cpu/second-problem-statement) | WorkBuddy Sites static web page | https://second-problem-statement-2.onrender.com | LIVE |
| CollabDocs — Collaborative Editor | [Google-collab-editor-](https://github.com/samarthdarak24-cpu/Google-collab-editor-) | Render Docker web service (React client + Express/Socket.IO API + MongoDB) | https://collab-doc-editor-57uw.onrender.com | LIVE |
| Razorpay E-Commerce Platform | [Razorpay](https://github.com/samarthdarak24-cpu/Razorpay) | — | — | NOT DEPLOYABLE |

## Render deployment pass

All 12 live applications are now exposed through Render from their GitHub repositories (native Node/Python/Docker services plus static sites), including ProofTrace, Signalpost Workspace, DocuTrace, Signalpost Evidence Engine, OnionSure Quality, Kolam AI and Shelter Design Studio. The earlier WorkBuddy Sites demos remain available as backups, but the portfolio now links to the Render deployments.

## Already deployed and re-verified

These public links were verified again against the live services:

- **AIGuard** — frontend and `/api/docs` returned HTTP 200.
- **TrustDrive** — frontend and `/api/v1/health/ready` were reached.
- **ProofTrace** — WorkBuddy share link returned HTTP 200 and renders the application.
- **Precedent** — frontend, `/health` and `/openapi.json` returned HTTP 200.
- **GridHeal: Recovery Lab** — frontend and API `/openapi.json` returned HTTP 200.
- **LostLink AI** — frontend returned HTTP 200.

## Newly deployed in this pass

### DocuTrace

- **Source:** `document-verification`
- **Build:** React + TypeScript + Vite frontend bundled into the FastAPI service; SQLite database seeded on startup.
- **Live demo:** https://docutrace-jf7q.onrender.com
- **API docs:** https://docutrace-jf7q.onrender.com/docs
- **Health:** https://docutrace-jf7q.onrender.com/api/health
- **Verified:** dashboard, Templates page with 8 seeded templates, API health, Swagger docs, and zero browser console errors.

### Signalpost Evidence Engine

- **Source:** `Signalpost-Build-An-Agent-That-Finds-Company-Information`
- **Build:** Self-contained stdlib Python server serving the real `web-next` console and the JSON API over a bundled SQLite registry mirror and 200 profiles.
- **Live demo:** https://signalpost-evidence-engine.onrender.com
- **Verified:** overview, Company Search with 200 profiles, `/api/health`, `/api/profiles`, `/api/score`, and zero browser console errors.
- **Note:** The optional Redis/FastStream live bridge is intentionally excluded; it is not needed by the public console.

### Shelter Design Studio

- **Source:** `second-problem-statement`
- **Build:** Next.js 14 static export of the complete client-side thermal comfort simulation.
- **Live demo:** https://second-problem-statement-2.onrender.com
- **Verified:** landing page, `/dashboard` route, interactive dashboard render, and zero browser console errors.

### Kolam AI

- **Source:** `1clg-kolam`
- **Build:** Vite static export using the repository's bundled deterministic mathematics sandbox; routing changed to hash-based routing so all client routes work on a static host.
- **Live demo:** https://kolam-ai-gt73.onrender.com
- **Verified:** landing page, AI Studio/login route, internal navigation, and zero browser console errors after fixing a missing `Link` import in the source bundle.
- **Note:** The original desktop-only Python analysis service is not included; the public demo uses the application's own sandbox simulator.

## Re-audit pass: additional deployments

Every project still marked not deployed was re-inspected for documented demo or fallback modes. Two applications had genuine built-in fallbacks and were deployed and verified:

### Signalpost Workspace

- **Source:** `company-inteligence-platform`
- **Build:** Next.js 16 app packaged as a single Node.js HTTP service. The repository's documented in-memory demo dataset is used because PostgreSQL is unavailable in the publishing sandbox.
- **Live demo:** https://signalpost-workspace.onrender.com
- **Verified:** landing page, `/app` overview with 10 seeded Norwegian companies, `/app/companies`, `/api/search?q=aker`, `/api/stats` in demo mode, and zero browser console errors.

### OnionSure Quality

- **Source:** `1st-problem` (`onionsure-quality`)
- **Build:** React + Vite frontend served by the Python Flask service on a single port. The service's documented simulated detection fallback (`FALLBACK_SIMULATION`) is used because the YOLO weights are not present in the repository; the heavy Ultralytics dependency is therefore optional in the deployment copy.
- **Live demo:** https://onionsure-quality.onrender.com
- **Verified:** landing page renders the Quality Detection UI, `/api/health` responds, `/api/detect-base64` returns `success: true` with `mode: FALLBACK_SIMULATION`, and zero browser console errors.
- **Note:** Real YOLO detection requires adding the model weights (`segmentation.pt`, `classification.pt`) and installing Ultralytics.

## Blocked projects

| Project | Blocker | What would unblock it |
|---|---|---|
| KisanNexus | Requires PostgreSQL, MongoDB, Redis, MinIO/S3 and MQTT for the full stack. | Supply managed database/object-store services and deploy the multi-service stack on a platform that supports them. |
| JewelFit | Monorepo API + web + Python try-on service; web expects `NEXTAUTH_SECRET`, Google OAuth credentials and `NEXT_PUBLIC_API_URL`. | Provide production secrets and a host that can run all three services. |
| SnackShield | Backend declares MongoDB/Mongoose; sandbox provides no MongoDB. | Attach a managed MongoDB URI and deploy API plus built frontend on a multi-service host. |
| Heirloom | pnpm monorepo with web, API, worker, blockchain contracts and Socket.IO; no single-port production config is present. | Add a production deployment manifest and provide the required shared services/keys. |

## Not deployable as web applications from the current source

- **AI Micro Learning** — the repository is a Flutter mobile app. Its `web/index.html` is the unbuilt Flutter shell (`flutter_bootstrap.js`), and the publishing environment has no Flutter toolchain to produce a real web build.
- **Razorpay E-Commerce Platform** — Java/Spring Boot with MySQL. The available publishing sandbox supports Node.js, Python, Go and static sites only, and does not provide MySQL or a JVM/Maven/Gradle build.

## Hosting services used

- **Render** — existing production deployments for AIGuard, TrustDrive, Precedent, GridHeal and LostLink AI.
- **WorkBuddy Sites, static web pages** — ProofTrace, Shelter Design Studio, Kolam AI.
- **WorkBuddy Sites, Python HTTP services** — DocuTrace, Signalpost Evidence Engine, OnionSure Quality.
- **WorkBuddy Sites, Node.js HTTP service** — Signalpost Workspace.
- **GitHub Pages (`gh-pages` branch)** — the portfolio site that links to every deployment.

## Environment variables and configuration

- **DocuTrace:** `DATABASE_URL` defaults to a bundled SQLite database; `UPLOAD_DIR`, `REPORT_DIR` and `OCR_ENABLED` are set inside the deploy copy. No secrets are required.
- **Signalpost Evidence Engine:** no API keys required for the public registry-backed console. Optional live research keys (`BRAVE_API_KEY`, `ANTHROPIC_API_KEY`) are not used by this deployment.
- **Shelter Design Studio / Kolam AI:** static builds; no runtime secrets required.
- **Signalpost Workspace:** no database or secrets required for the public demo; the app runs on its bundled in-memory dataset.
- **OnionSure Quality:** no secrets required for the simulated fallback. Real inference needs model weights plus Ultralytics installed.
- **Existing Render services:** documented in `PROJECT_DEPLOYMENT_AUDIT.md`; any provider API keys remain configured on Render and are not stored in this repository.

## Verification method

Every `LIVE` URL was checked with an HTTP request and rendered in a real browser. Important routes were opened, API documentation and health endpoints were probed where present, and browser console/page errors were inspected. Only applications that passed those checks were marked `LIVE`.

## Future actions

1. Provide managed PostgreSQL/MongoDB/Redis/MySQL services for the four remaining blocked projects, then deploy them as multi-service stacks.
2. Supply production OAuth and NextAuth secrets for JewelFit.
3. Build the Flutter web target for AI Micro Learning before attempting a public web deployment.
4. Add a JVM-capable host and MySQL for the Razorpay project.
5. Add the Ultralytics model weights and dependency to OnionSure Quality to upgrade it from simulated detection to real YOLO inference.
6. Attach managed PostgreSQL to Signalpost Workspace to move it from in-memory demo data to live seeded persistence.
