# Project Deployment Audit — GitHub Mapping and Verified Render Integration

Audit date: 2026-12-18.

> **Update:** this document records the earlier GitHub-to-Render mapping pass. Six additional projects were subsequently deployed and verified (DocuTrace, Signalpost Evidence Engine, Shelter Design Studio, Kolam AI, Signalpost Workspace and OnionSure Quality). See [`PORTFOLIO_DEPLOYMENT_REPORT.md`](PORTFOLIO_DEPLOYMENT_REPORT.md) for the current 12-LIVE / 4-BLOCKED / 2-NOT-DEPLOYABLE classification.

Scope: the supplied GitHub repositories, the supplied Render URLs, the AIGuard deployment URLs documented in the `trident` README, and the existing portfolio dataset. The audit used repository README files and source trees, `render.yaml` files, frontend JavaScript bundles, rendered HTML titles, health endpoints, OpenAPI/Swagger documentation and direct browser inspection. A deployment was linked only when the deployed application identity and behaviour matched the repository implementation. Similar hostnames or project names were not treated as sufficient evidence.

## Verified deployment matrix

| Project | GitHub Repository | Render URL | Frontend/API | Match Confidence | Verification |
|---|---|---|---|---|---|
| AIGuard | https://github.com/samarthdarak24-cpu/trident | https://aiguard-web-gw5v.onrender.com | Frontend / Live Demo | High | Final check returned HTTP 200 and title “AIGuard — Secure every AI action before execution”. The deployed interface matches the policy-governed AI agent console in the repository, and the `trident` README identifies this URL as the AIGuard frontend. |
| AIGuard API | https://github.com/samarthdarak24-cpu/trident | https://aiguard-api-6f3i.onrender.com | Backend API / API documentation | High | `/api/docs` and `/api/v1/system/health` returned HTTP 200. Source `backend/app/main.py` sets `docs_url="/api/docs"` and `openapi_url="/api/openapi.json"`; the health response identifies `service: aiguard-api`. Shown as API documentation, not as a second frontend demo. |
| TrustDrive | https://github.com/samarthdarak24-cpu/we-duo | https://we-duo-65t8.onrender.com | Frontend / Live Demo | High | Final check returned HTTP 200 and title “TrustDrive — Every Car Has a Story. Discover the Truth.”. The rendered application is the TrustDrive vehicle-history interface. The `we-duo` repository and deployment configuration name the same service, and `/api/v1/health/ready` returned HTTP 200. |
| Precedent | https://github.com/samarthdarak24-cpu/codex48 | https://precedent-web.onrender.com | Frontend / Live Demo | High | Final check returned HTTP 200 and title “Precedent — A Smarter Way to Manage Brand Rules and Approvals”. The deployed JavaScript bundle calls `https://precedent-api-sny7.onrender.com`, linking this frontend to its backend. |
| Precedent API | https://github.com/samarthdarak24-cpu/codex48 | https://precedent-api-sny7.onrender.com | Backend API / Swagger | High | The root path returns a normal framework 404, but `/docs`, `/health` and `/openapi.json` returned HTTP 200. OpenAPI title is `Precedent`, and the frontend bundle references this API host. Shown only as API documentation. |
| GridHeal: Recovery Lab | https://github.com/samarthdarak24-cpu/energy-simulation | https://gridheal-frontend.onrender.com | Frontend / Live Demo | High | Final check returned HTTP 200 and title “GridHeal: Recovery Lab”. The frontend bundle calls `https://simulation-energy.onrender.com`, and the repository contains the matching simulation UI and API code. |
| GridHeal: Recovery Lab — alternate deployment | https://github.com/samarthdarak24-cpu/energy-simulation | https://energy-simulation.onrender.com | Alternate frontend | High | Final check returned HTTP 200 with the same “GridHeal: Recovery Lab” title. It serves the same product, so it is exposed as an alternate deployment link rather than a duplicate project card. |
| GridHeal API | https://github.com/samarthdarak24-cpu/energy-simulation | https://simulation-energy.onrender.com | Backend API / Swagger | High | `/docs` returned HTTP 200. Earlier direct browser inspection showed JSON identifying `project: GridHeal: Recovery Lab`, `status: Online` and `docs: /docs`; Swagger UI exposes the GridHeal API. The frontend bundle confirms this API host. |
| LostLink AI | https://github.com/samarthdarak24-cpu/1stsolo-hackathon | https://onestsolo-hackathon-1frontend.onrender.com | Frontend / Live Demo | High | Final check returned HTTP 200 and title “LostLink AI — Lost Today. Found Tomorrow.”. The deployed title and lost-and-found workflow match the hackathon repository and its demo documentation. |
| ProofTrace | https://github.com/samarthdarak24-cpu/verify-ai-blockchain-cp | https://wbapp-yomcbkirgcfjfqjlogn0zu.apps.workbuddy.host/?sharecode=LCT75ZYPVH | Hosted demo — not a Render URL | High | Final check returned HTTP 200. This is the existing verified hosted demo for the ProofTrace project; it is retained as a Live Demo, but it is not represented as a Render deployment. |
| CN Lab Experiments | No matching supplied repository | https://cnexp.onrender.com | Unmatched frontend | None | Final check returned HTTP 200 and title “CN Lab Experiments”, but no supplied repository contains this application. Deployed content matched an external CN practicals repository, so this URL was not added to any portfolio project. |

## Why each Render deployment was linked

- **AIGuard frontend/API:** the `trident` README explicitly documents both Render URLs. The frontend title matches AIGuard, the API exposes AIGuard-specific OpenAPI/health routes, and no other portfolio project shares this implementation.
- **TrustDrive:** the `we-duo` repository contains the TrustDrive product and deployment configuration. The deployed page renders the TrustDrive brand and vehicle-history product, and its readiness endpoint responds successfully.
- **Precedent:** the frontend renders the Precedent brand, while the deployed JavaScript bundle contains the Precedent API host. The API's OpenAPI document and health endpoint confirm it belongs to the same application.
- **GridHeal:** both supplied frontend URLs render the same GridHeal application. The GridHeal frontend bundle points to `simulation-energy.onrender.com`, and that service identifies itself as the GridHeal API. This is one project with one frontend card, one alternate deployment link and one API documentation link.
- **CN Lab Experiments:** no repository-level evidence connected this deployment to KisanNexus or any other supplied project, so it was deliberately left unassigned.

## Duplicate project repositories

- `ai-blockchain-verification` repeated the already-audited ProofTrace repository `verify-ai-blockchain-cp`; its separate card was removed.
- `bit-ans-build-2nd` was a second implementation of Heirloom from the `heirlooms` repository; its separate card was removed.
- The deployed portfolio now contains 18 unique project cards instead of the earlier 20 cards.

## Services that were unreachable or required retry

- `simulation-energy.onrender.com` failed an early command-line HTTP probe. It was retried with a real browser and later with HTTP documentation checks; the GridHeal API and Swagger UI loaded successfully.
- `precedent-api-sny7.onrender.com` returns 404 at the bare root path. This is expected because it is an API service, not a frontend. `/docs`, `/health` and `/openapi.json` were verified successfully.
- No supplied deployment URL was considered offline in the final recheck; all URLs in the matrix returned HTTP 200 at their verified paths.

## Projects without a verified live deployment

The following cards correctly display **Not deployed** and expose only their verified GitHub/documentation links:

1. KisanNexus
2. AI Micro Learning
3. JewelFit
4. SnackShield
5. Signalpost Workspace
6. DocuTrace
7. Signalpost Evidence Engine
8. Heirloom
9. OnionSure Quality
10. Kolam AI
11. Shelter Design Studio
12. Razorpay E-Commerce Platform

## Missing source repository

`https://cnexp.onrender.com` is a live CN Lab Experiments application, but none of the supplied GitHub repositories contains its source. It is documented here as an unmatched deployment and is not shown as any portfolio project's Live Demo.

## Implemented portfolio changes

- Deduplicated project data in `data/portfolio.json` from 20 cards to 18 unique projects.
- Added `deploymentStatus` to every project.
- Added verified frontend, backend/API, API documentation, health and alternate deployment URLs where evidence supports them.
- Added verified screenshots for AIGuard and OnionSure Quality; projects without genuine repository screenshots use the generated architecture diagram instead.
- Updated `projects.html` cards with Live Demo, Source Code and deployment status links.
- Updated the details view with frontend demo, source code, API documentation, alternate deployment, documentation, screenshots and a deployment-status note.
- All external links use a new tab with `rel="noopener"`.

## Final deployment summary

- Verified deployed project cards: 6 (AIGuard, TrustDrive, ProofTrace, Precedent, GridHeal: Recovery Lab, LostLink AI).
- Projects without a verified live deployment: 12.
- Render deployments verified and linked: AIGuard frontend/API, TrustDrive, Precedent frontend/API, GridHeal frontend/alternate frontend/API, LostLink AI.
- Render deployment verified but intentionally unlinked: CN Lab Experiments.
- Non-Render hosted demo retained and verified: ProofTrace.
