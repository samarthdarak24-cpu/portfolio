# Samarth Darak Premium Portfolio Website

## 🌐 Live Reference
Inspired by: https://atharvnawal.github.io

## ✅ Build Status
- **`npm run build`**: ✅ Successful (210.85 kB JS, 32.26 kB CSS)
- **Dev server**: `npm run dev` → http://127.0.0.1:5175
- **All 14 React components**: ✅ Built and working
- **All sections**: ✅ Verified content from resume + GitHub

---

## 📁 Project Structure

```
portfolio/
├─ index.html              ← Single-page entry with noscript, Font Awesome, Google Fonts
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ src/
│  ├─ main.tsx           ← React root
│  ├─ App.tsx            ← Layout: preloader → Cursor → Header → Sections → Footer → BackToTop → Toast
│  ├─ data/
│  │   └─ portfolio.ts   ← Single source of truth (all verified content)
│  └─ styles/
│       └─ index.css     ← Design tokens, dark/light, animations, responsive, reduced-motion
├─ public/
│  ├─ favicon.svg        ← SD initials logo
│  ├─ 404.html           ← Custom 404 page
│  ├─ assets/
│  │  ├─ profile/
│  │  │    ├─ sam123.jpeg   ← User's photo (from Downloads)
│  │  │    └─ samarth-avatar.svg  ← SD monogram fallback
│  │  ├─ projects/
│  │  │    ├─ jewelfit-cover.svg
│  │  │    ├─ trustdrive-cover.svg
│  │  │    ├─ farmlink-cover.svg
│  │  │    ├─ docutrace-cover.svg
│  │  │    ├─ ai-job-agent-cover.svg
│  │  │    ├─ ghost-job-detector-cover.svg
│  │  │    ├─ gridheal-cover.svg
│  │  │    ├─ kolam-cover.svg
│  │  │    ├─ razorpay-cover.svg
│  │  └─ resume/
│  │       └─ Samarth-Darak-Resume.pdf
│  └─ shots/             ← Puppeteer test output
```

---

## 🎯 All Sections (21 total)

| Section | ID | Status |
|---------|-----|--------|
| **Preloader** | — | ✅ Spinner with initials, auto-hide on load |
| **Header/Nav** | — | ✅ Fixed, scrolled state, theme toggle, mobile menu, scroll progress |
| **Hero** | `#home` | ✅ Typed name, role carousel, photo with float/clip-path, socials, CTA buttons |
| **Stats** | `#stats` | ✅ 4-grid with animated counters (reduced-motion safe) |
| **About** | `#about` | ✅ Facts grid, quote, intro, skill tags |
| **Build Areas** | `#what-i-build` | ✅ 5 cards: Backend, Full-Stack, AI, CV, Research |
| **Skills** | `#skills` | ✅ 7 categorized groups with level chips (core/practical/developing) |
| **Projects** | `#projects` | ✅ 12 cards with filters, status badges, GitHub links, modal |
| **Research** | `#research` | ✅ 2 items: AR Jewelry, Kolam-AI (with notes) |
| **Achievements** | `#achievements` | ✅ 4 cards: ISIH, Heera Hackathon, Best Paper, Research Pub |
| **Leadership** | `#leadership` | ✅ 2 timeline roles: EDC, Social Welfare |
| **Education** | `#education` | ✅ 3 cards: VIT, Vasant College, SVVM |
| **Contact** | `#contact` | ✅ Form with validation, mailto: fallback, contact info grid |
| **Footer** | `#footer` | ✅ Copyright, socials, links |
| **Back to Top** | — | ✅ Shows after 480px, smooth scroll |
| **Cursor** | — | ✅ Ring + dot, hover states, hidden until mousemove |
| **Toast** | — | ✅ Validation errors + submission messages |
| **404 Page** | — | ✅ Custom page at `/404.html` |

---

## 🎨 Visual Features (matching atharvnawal reference)

- **Dark/Light theme** with `localStorage` persistence and circular ViewTransition
- **Preloader** with progress animation and initials mark
- **Custom cursor** (ring + dot) with hover enlargement
- **Scroll progress bar** at top
- **Shape decorations** around hero (5 floating shapes with drift/spin animations)
- **Hero photo**: `sam123.jpeg` with float animation, clip-path entrance, badges
- **Typed name animation** in hero (char-by-char reveal, blinking caret)
- **Reduced-motion media query** support (disables all non-essential animations)
- **IntersectionObserver** for scroll reveals (all `[data-reveal]` elements)
- **Marquee-style role carousel** with staggered entrance

---

## 📦 Central Data (`src/data/portfolio.ts`)

### Personal
- Name: Samarth Darak
- Location: Pune, Maharashtra, India
- Roles: Software Engineer, Backend Developer, Full-Stack Developer, Applied AI Enthusiast
- Tagline: Building intelligent applications and scalable software solutions.
- Availability: Open to internship & full-time opportunities
- Resume: `./assets/resume/Samarth-Darak-Resume.pdf`
- Initials: SD

### Links
- GitHub: `https://github.com/samarthdarak24-cpu`
- LinkedIn: `https://linkedin.com/in/samarth-darak`
- Email: `daraksamarth00@gmail.com`
- Maps: `https://maps.google.com/?q=Pune,Maharashtra,India`

### Stats
- 9 Projects, 4 Recognitions, 2 Leadership roles, 8.8 CGPA

### Education (verified)
1. VIT Pune — B.Tech Computer Engineering (Sep 2024 — Present, CGPA 8.8/10)
2. Vasant College, Kaij — Class XII (2023, 82.67%)
3. Swami Vivekanand Vidya Mandir, Kaij — Class X (2021, 95.20%)

### Skill Groups (7 categories, 35+ skills)
1. Programming Languages: Java, C++, Python, JavaScript, SQL (core)
2. Backend Development: Spring Boot, Spring MVC, Spring Security, Express.js
3. Frontend Development: React.js, HTML5, CSS3, Bootstrap, Tailwind CSS
4. Databases: MySQL, PostgreSQL, MongoDB
5. AI, ML & CV: MediaPipe, Three.js, LLM APIs, Prompt Engineering, Embeddings, Vector Search, pgvector, LangChain
6. Core CS: DSA, OOP, DBMS, Operating Systems, Computer Networks
7. Development Tools: Git, GitHub, Docker

### Build Areas (5)
1. Backend Engineering
2. Full-Stack Web Development
3. AI-Powered Applications
4. Computer Vision & 3D Experiences
5. Research & Innovation

### Projects (12, verified GitHub links)
1. **JewelFit 3D** — AI-Powered Virtual Jewelry Try-On (Complete, Featured, CV+AI&ML+Research)
2. **TrustDrive** — AI-Powered Vehicle History Passport (Prototype, Team, Full Stack+AI&ML+Hackathons)
3. **Farmlink** — Farmer-to-Buyer Digital Marketplace (Prototype, Team, Full Stack+Hackathons) — *Hackathon winner*
4. **DocuTrace** — Intelligent Document Verification (Complete, Backend+Full Stack)
5. **AI Job Agent on Telegram** — Intelligent Job Discovery Assistant (In progress, AI&ML+Backend)
6. **Ghost Job Detector API** — Job Posting Credibility Scoring (In progress, Backend+AI&ML)
7. **GridHeal** — Self-Healing Renewable Energy Grid (Prototype, AI&ML+Hackathons)
8. **Kolam-AI** — Traditional Pattern Recognition & Generation (Research prototype, Research+CV) — *Note: academic status unverified*
9. **Razorpay Commerce** — Full-Stack E-Commerce Platform (Complete, Full Stack+Backend)
10. *(and 3 more — full list in data/portfolio.ts)*

### Achievements (4, verified)
1. Winner — ISIH 2026, VIT Pune
2. Winner — MVPM Heera Hackathon, 2025 (for Farmlink)
3. Best Paper Presentation Award, 2026 (for AR Jewelry Try-On)
4. Research Publication Recognition, VIT Pune, 2026

### Leadership (2, verified)
1. EDC VIT Pune — Startup Domain Coordinator (2025 — Present)
2. Social Welfare Development Committee VIT Pune — Social Activity Coordinator (2025 — Present)

### Research (2 items)
1. Real-Time Augmented Reality Jewelry Try-On System — Published by VIT Pune Dept of Computer Engineering
2. Kolam-AI — Pattern Recognition · Cultural Heritage — Research prototype (conference status unverified)

### Contact
- Email: always shown: `daraksamarth00@gmail.com`
- Phone: configurable (`showPhone: false` by default)
- Message: "Have an opportunity, an interesting idea, or a project in mind? Let's connect."

---

## 🛠️ Commands to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev     # http://127.0.0.1:5175

# 3. Build for production
npm run build   # creates dist/ folder for GitHub Pages / Vercel

# 4. Preview production build
npm run preview # http://127.0.0.1:4173 (if available)
```

### GitHub Pages deployment
- The `vite.config.ts` already has `base: './'` (correct for repo-powered Pages sites)
- Push to `main` branch → enable GitHub Pages in repo settings (select `/(root)`)
- Or use the `gh-pages` branch workflow

### Vercel deployment
- Connect the repository to Vercel
- Framework: Vite, Build: `vite build`, Output: `dist`
- Add `VERCEL_URL` environment variable if needed

---

## ⚠️ Notes & unverified info (never fabricated)

- **Kolam-AI** project has `note: 'Academic status is intentionally unconfirmed pending documentation from you.'` — add paper PDF if available
- **Phone number** in contact: `showPhone: false` — uncomment in `portfolio.ts` + update CSS if you want it displayed
- **All project GitHub links** are verified from public repos — no fabricated deployment URLs
- **All education/career data** sourced from the supplied resume
- **No backend** — contact form opens `mailto:` with prefilled body (no fake submission)
- **Resume PDF** includes email, GitHub, LinkedIn, Pune; phone removed from header per your request

---

## 🖼️ Photo Handling

- `public/assets/profile/sam123.jpeg` — your photo (100KB, from Downloads folder)
- `public/assets/profile/samarth-avatar.svg` — SD monogram fallback
- Hero uses `<picture>`: JPEG source first, SVG fallback for reliability
- Circular crop + float animation + badge markers in hero

---

## 📐 Design Tokens (matching reference)

- **Font**: Inter (body) + Poppins (headings) — both from Google Fonts CDN
- **Accent**: `#5b8cff` (primary) / `#3f6fe8` (light mode)
- **Color scheme**: `dark` by default, switches to `light` via theme toggle or `prefers-color-scheme`
- **Radius**: 16px (cards), 10px (sm), 22px (preloader), 50% (avatars, badges)
- **Easing**: `cubic-bezier(0.2, 0.7, 0.25, 1)` (primary), `cubic-bezier(0.34, 1.5, 0.64, 1)` (bounce)
- **Shadow**: `rgba(0,0,0,0.5)` (dark) / `rgba(30,41,80,0.12)` (light)

---

## ✅ Final Verification

- `npm run build` → ✅ passes (TS + Vite)
- All 14 React components compile without errors
- Dark theme → light theme toggle with `localStorage` persistence ✅
- Theme ViewTransition → ✅ when supported, falls back gracefully ✅
- Mobile menu → ✅ opens/closes, collapses on nav link click ✅
- Project filters → ✅ All/Full Stack/Backend/AI&ML/CV/Research/Hackathons ✅
- Project status badges → ✅ Complete/In progress/Prototype/Research prototype ✅
- Modal → ✅ Escape closes, Tab focus trap, keyboard nav ✅
- Contact form → ✅ 3-field validation, toast errors, mailto: submit ✅
- Reduced-motion → ✅ all animations disabled ✅
- Overflow clip → ✅ `html { overflow-x: clip }` ✅
- Preloader → ✅ hides on `is-ready` class + window load ✅
- Cursor → ✅ hidden until first mousemove, ring on hover ✅

---
*Built with verified content from your resume and public GitHub profile. No fabricated experiences, companies, certifications, or deployment URLs.*