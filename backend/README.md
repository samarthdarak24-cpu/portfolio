# Portfolio Backend API

Small Node.js + Express backend for [Samarth Darak's portfolio](https://samarthdarak24-cpu.github.io/portfolio/).
It stores **projects** and **certificates** (title, issuer/date, description, photo, live/GitHub/credential links) and lets the site owner manage them from the admin panel.

- **Production storage:** commits `data/portfolio.json` and uploaded images (`assets/uploads/...`) to the `gh-pages` branch of `samarthdarak24-cpu/portfolio` via the GitHub Contents API. Every save is a durable git commit and automatically triggers GitHub Pages to republish.
- **Local development storage:** JSON file (`backend/data/portfolio.json`) + `backend/uploads/`. Used when `GITHUB_TOKEN` is empty.

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | public | Health check (`{ ok: true, storage, time }`) |
| GET | `/api/portfolio` | public | Public projects + certificates JSON |
| POST | `/api/admin/login` | password | `{ password }` → `{ token, expiresAt }` (7 days, rate-limited) |
| GET | `/api/admin/portfolio` | Bearer token | Fresh content for the admin editor |
| PUT | `/api/admin/portfolio` | Bearer token | Validate + save `{ projects, certificates }` |
| POST | `/api/admin/upload` | Bearer token | `{ kind, filename, dataUrl }` → upload image (PNG/JPG/WEBP/GIF/SVG, max 5 MB), returns `{ path, url }` |

## Environment variables

| Variable | Required | Notes |
|---|---|---|
| `ADMIN_PASSWORD` | yes | Admin panel password |
| `TOKEN_SECRET` | recommended | Signs admin session tokens (any long random string) |
| `GITHUB_TOKEN` | production | Token with contents read/write on `GITHUB_REPO` (enables durable storage) |
| `GITHUB_REPO` | no | Default `samarthdarak24-cpu/portfolio` |
| `GITHUB_BRANCH` | no | Default `gh-pages` |
| `GITHUB_DATA_PATH` | no | Default `data/portfolio.json` |
| `GITHUB_UPLOADS_DIR` | no | Default `assets/uploads` |
| `SITE_BASE_URL` | no | Default `https://samarthdarak24-cpu.github.io/portfolio/` |
| `PORT` | Render sets it | Default `4000` |
| `LOCAL_DATA_FILE`, `LOCAL_UPLOADS_DIR` | no | Only for local dev (when `GITHUB_TOKEN` is empty) |

Never commit `.env` or tokens. Copy `.env.example` to `.env` for local work.

## Run locally

```powershell
cd backend
npm install
$env:ADMIN_PASSWORD = "dev-password"
npm start
# API: http://localhost:4000/api/health
npm test
```

## Run on Render

- Service type: **Web Service**, runtime Node, free plan, region Singapore.
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`
- Env vars: `ADMIN_PASSWORD`, `TOKEN_SECRET`, `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH`, `GITHUB_DATA_PATH`, `GITHUB_UPLOADS_DIR`, `SITE_BASE_URL`.

Free Render web services spin down after inactivity; the first request after a pause may take ~30–60 seconds to wake up.
