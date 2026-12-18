import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadConfig(env = process.env) {
  const siteBaseUrl = (env.SITE_BASE_URL || 'https://samarthdarak24-cpu.github.io/portfolio/').trim();
  return {
    port: Number(env.PORT) || 4000,
    adminPassword: env.ADMIN_PASSWORD || '',
    tokenSecret: env.TOKEN_SECRET || '',
    tokenTtlSeconds: Number(env.TOKEN_TTL_SECONDS) || 7 * 24 * 60 * 60,
    siteBaseUrl: siteBaseUrl.endsWith('/') ? siteBaseUrl : siteBaseUrl + '/',
    github: {
      token: (env.GITHUB_TOKEN || '').trim(),
      repo: (env.GITHUB_REPO || 'samarthdarak24-cpu/portfolio').trim(),
      branch: (env.GITHUB_BRANCH || 'gh-pages').trim(),
      dataPath: (env.GITHUB_DATA_PATH || 'data/portfolio.json').trim(),
      uploadsDir: (env.GITHUB_UPLOADS_DIR || 'assets/uploads').trim(),
    },
    local: {
      dataFile: env.LOCAL_DATA_FILE || path.join(backendRoot, 'data', 'portfolio.json'),
      uploadsDir: env.LOCAL_UPLOADS_DIR || path.join(backendRoot, 'uploads'),
    },
  };
}
