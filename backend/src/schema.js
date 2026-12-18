import crypto from 'node:crypto';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = 'HttpError';
  }
}

export const PROJECT_CATEGORIES = ['web', 'ai', 'backend', 'research', 'hackathon'];

function str(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function uniqueId(base, used) {
  let id = base || 'item';
  let n = 2;
  while (used.has(id)) id = `${base || 'item'}-${n++}`;
  used.add(id);
  return id;
}

function httpUrl(value, field, errors, required = false) {
  const s = str(value, 600);
  if (!s) {
    if (required) errors.push(`${field} is required`);
    return '';
  }
  try {
    const u = new URL(s);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') {
      errors.push(`${field} must start with http:// or https://`);
      return '';
    }
    return u.href;
  } catch {
    errors.push(`${field} is not a valid URL`);
    return '';
  }
}

function assetPathOrUrl(value, field, errors) {
  const s = str(value, 600);
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return httpUrl(s, field, errors);
  if (/^(assets|uploads)\/[A-Za-z0-9._\-/]+$/.test(s) && !s.includes('..')) return s;
  errors.push(`${field} must be an http(s) URL or a relative assets/ or uploads/ path`);
  return '';
}

export function sanitizeProject(input, index, used) {
  const p = input && typeof input === 'object' ? input : {};
  const errors = [];
  const title = str(p.title, 160);
  if (!title) throw new HttpError(400, `Project #${index + 1}: title is required`);

  const category = PROJECT_CATEGORIES.includes(p.category) ? p.category : 'web';
  const techInput = Array.isArray(p.tech) ? p.tech : String(p.tech || '').split(',');
  const tech = techInput.map(t => str(t, 40)).filter(Boolean).slice(0, 20);
  const pointsInput = Array.isArray(p.points) ? p.points : String(p.points || '').split('\n');
  const points = pointsInput.map(t => str(t, 500)).filter(Boolean).slice(0, 12);

  const cover = assetPathOrUrl(p.cover, 'cover image', errors);
  const coverAlt = str(p.coverAlt, 200);
  const githubUrl = httpUrl(p.githubUrl, 'githubUrl', errors);
  const liveUrl = httpUrl(p.liveUrl, 'liveUrl', errors);

  if (errors.length) throw new HttpError(400, `Project "${title}": ${errors.join('; ')}`);

  const rawId = str(p.id, 80);
  return {
    id: uniqueId(slugify(rawId || title), used),
    title,
    category,
    tech,
    points,
    cover,
    coverAlt,
    githubUrl,
    liveUrl,
  };
}

export function sanitizeCertificate(input, index, used) {
  const c = input && typeof input === 'object' ? input : {};
  const errors = [];
  const title = str(c.title, 200);
  if (!title) throw new HttpError(400, `Certificate #${index + 1}: title is required`);

  const issuer = str(c.issuer, 160);
  const date = str(c.date, 60);
  const description = str(c.description, 1000);
  const image = assetPathOrUrl(c.image, 'certificate image', errors);
  const credentialUrl = httpUrl(c.credentialUrl, 'credentialUrl', errors);

  if (errors.length) throw new HttpError(400, `Certificate "${title}": ${errors.join('; ')}`);

  const rawId = str(c.id, 80);
  return {
    id: uniqueId(slugify(rawId || title), used),
    title,
    issuer,
    date,
    description,
    image,
    credentialUrl,
  };
}

export function sanitizePortfolio(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be a JSON object with projects and certificates');
  }
  if (body.projects !== undefined && !Array.isArray(body.projects)) {
    throw new HttpError(400, 'projects must be an array');
  }
  if (body.certificates !== undefined && !Array.isArray(body.certificates)) {
    throw new HttpError(400, 'certificates must be an array');
  }
  const projectsIn = body.projects || [];
  const certsIn = body.certificates || [];
  if (projectsIn.length > 200) throw new HttpError(400, 'Too many projects (max 200)');
  if (certsIn.length > 300) throw new HttpError(400, 'Too many certificates (max 300)');

  const usedProjectIds = new Set();
  const usedCertIds = new Set();
  const projects = projectsIn.map((p, i) => sanitizeProject(p, i, usedProjectIds));
  const certificates = certsIn.map((c, i) => sanitizeCertificate(c, i, usedCertIds));
  return { projects, certificates };
}
