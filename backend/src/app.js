import express from 'express';
import { loadConfig } from './config.js';
import { createStore } from './store.js';
import { createAuth } from './auth.js';
import { HttpError, sanitizePortfolio } from './schema.js';

const IMAGE_TYPES = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
};
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;

function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string' || !dataUrl) throw new HttpError(400, 'dataUrl is required');
  const match = /^data:(image\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUrl);
  if (!match) throw new HttpError(400, 'File must be a base64 data URL of a PNG, JPG, WEBP, GIF or SVG image');
  const ext = IMAGE_TYPES[match[1].toLowerCase()];
  if (!ext) throw new HttpError(400, 'Only PNG, JPG, WEBP, GIF or SVG images are allowed');
  const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
  if (!buffer.length) throw new HttpError(400, 'Image file is empty');
  if (buffer.length > MAX_IMAGE_BYTES) throw new HttpError(413, 'Image is larger than 5 MB');
  return { buffer, ext };
}

function looksLikeImage(ext, buf) {
  switch (ext) {
    case 'png':
      return buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case 'jpg':
      return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8;
    case 'gif':
      return buf.length >= 6 && buf.subarray(0, 4).toString('ascii') === 'GIF8';
    case 'webp':
      return buf.length >= 12 && buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
    case 'svg': {
      const head = buf.subarray(0, 1024).toString('utf8').trim().toLowerCase();
      return head.includes('<svg');
    }
    default:
      return false;
  }
}

export function createApp(env = process.env) {
  const cfg = loadConfig(env);
  const store = createStore(cfg);
  const auth = createAuth({
    password: cfg.adminPassword,
    secret: cfg.tokenSecret,
    ttlSeconds: cfg.tokenTtlSeconds,
  });

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    res.setHeader('Access-Control-Max-Age', '86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.use(express.json({ limit: '12mb' }));

  // Local development: serve uploaded images (in production GitHub serves them from the repo).
  if (store.mode === 'local') {
    app.use('/uploads', express.static(cfg.local.uploadsDir, { fallthrough: true, maxAge: 0 }));
  }

  app.get('/', (req, res) => {
    res.json({
      ok: true,
      service: 'samarth-portfolio-api',
      storage: store.mode,
      endpoints: [
        'GET /api/health',
        'GET /api/portfolio',
        'POST /api/admin/login',
        'GET /api/admin/portfolio',
        'PUT /api/admin/portfolio',
        'POST /api/admin/upload',
      ],
    });
  });

  app.get('/api/health', (req, res) => {
    res.json({
      ok: true,
      service: 'samarth-portfolio-api',
      storage: store.mode,
      time: new Date().toISOString(),
    });
  });

  app.get('/api/portfolio', async (req, res) => {
    let data;
    try {
      data = await store.getPortfolio();
    } catch (err) {
      throw new HttpError(502, `Could not load portfolio content: ${err.message}`);
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, projects: data.projects, certificates: data.certificates });
  });

  // ---- Admin: login with simple in-memory rate limiting ----
  const loginAttempts = new Map();
  function attemptState(ip) {
    const now = Date.now();
    let rec = loginAttempts.get(ip);
    if (!rec || now - rec.start > LOGIN_WINDOW_MS) {
      rec = { count: 0, start: now };
      loginAttempts.set(ip, rec);
    }
    return rec;
  }

  app.post('/api/admin/login', (req, res) => {
    if (!auth.passwordConfigured) {
      throw new HttpError(503, 'Admin login is disabled: ADMIN_PASSWORD is not configured on the server.');
    }
    const ip = req.ip || 'unknown';
    const rec = attemptState(ip);
    if (rec.count >= LOGIN_MAX_ATTEMPTS) {
      throw new HttpError(429, 'Too many login attempts. Please wait a few minutes and try again.');
    }
    const password = req.body && typeof req.body.password === 'string' ? req.body.password : '';
    if (!auth.passwordMatches(password)) {
      rec.count++;
      throw new HttpError(401, 'Incorrect password');
    }
    loginAttempts.delete(ip);
    const { token, expiresAt } = auth.issueToken();
    res.json({ ok: true, token, expiresAt });
  });

  app.get('/api/admin/portfolio', auth.requireAdmin, async (req, res) => {
    let data;
    try {
      data = await store.getPortfolio({ fresh: true });
    } catch (err) {
      throw new HttpError(502, `Could not load portfolio content: ${err.message}`);
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, projects: data.projects, certificates: data.certificates });
  });

  app.put('/api/admin/portfolio', auth.requireAdmin, async (req, res) => {
    const clean = sanitizePortfolio(req.body);
    let saved;
    try {
      saved = await store.savePortfolio(clean);
    } catch (err) {
      throw new HttpError(502, `Could not save portfolio content: ${err.message}`);
    }
    res.json({
      ok: true,
      projects: saved.projects,
      certificates: saved.certificates,
      updatedAt: saved.updatedAt,
    });
  });

  app.post('/api/admin/upload', auth.requireAdmin, async (req, res) => {
    const { buffer, ext } = parseImageDataUrl(req.body && req.body.dataUrl);
    if (!looksLikeImage(ext, buffer)) {
      throw new HttpError(400, `File does not look like a valid ${ext.toUpperCase()} image`);
    }
    const kind = typeof req.body.kind === 'string' ? req.body.kind : 'image';
    let saved;
    try {
      saved = await store.saveImage({ buffer, ext, prefix: kind });
    } catch (err) {
      throw new HttpError(502, `Could not upload image: ${err.message}`);
    }
    res.status(201).json({
      ok: true,
      path: saved.path,
      url: saved.url,
      filename: saved.filename,
      bytes: buffer.length,
    });
  });

  // JSON 404 for unknown API routes.
  app.use('/api', (req, res) => {
    res.status(404).json({ ok: false, error: 'Not found' });
  });

  // Central error handler.
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err instanceof HttpError) {
      res.status(err.status).json({ ok: false, error: err.message });
      return;
    }
    if (err && err.type === 'entity.too.large') {
      res.status(413).json({ ok: false, error: 'Request body is too large (max 12 MB)' });
      return;
    }
    if (err && err.type === 'entity.parse.failed') {
      res.status(400).json({ ok: false, error: 'Invalid JSON body' });
      return;
    }
    console.error('[portfolio-api] Unhandled error:', err);
    res.status(500).json({ ok: false, error: 'Internal server error' });
  });

  return app;
}
