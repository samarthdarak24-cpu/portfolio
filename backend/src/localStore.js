import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

/**
 * Development storage: keeps content in a local JSON file and images in a local
 * uploads folder. NOT durable on Render free instances (ephemeral disk), so use
 * GITHUB_TOKEN storage in production.
 */
export function createLocalStore(cfg) {
  const { dataFile, uploadsDir } = cfg.local;

  async function getPortfolio() {
    try {
      const raw = await fs.readFile(dataFile, 'utf8');
      const parsed = JSON.parse(raw);
      return {
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      };
    } catch (err) {
      if (err && err.code === 'ENOENT') return { projects: [], certificates: [] };
      throw err;
    }
  }

  async function savePortfolio(data) {
    const payload = {
      projects: data.projects,
      certificates: data.certificates,
      updatedAt: new Date().toISOString(),
    };
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    return payload;
  }

  async function saveImage({ buffer, ext, prefix }) {
    const safePrefix = String(prefix || 'image').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'image';
    const filename = `${safePrefix}-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, filename), buffer);
    return { path: `uploads/${filename}`, url: `uploads/${filename}`, filename };
  }

  return { mode: 'local', getPortfolio, savePortfolio, saveImage };
}
