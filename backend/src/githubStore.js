import crypto from 'node:crypto';

const API = 'https://api.github.com';

/**
 * Durable production storage backed by a GitHub repository.
 * Content JSON lives at <repo>/<branch>:<dataPath>; images are committed under
 * <uploadsDir>. Every save creates a commit, which also triggers GitHub Pages
 * to redeploy the updated portfolio automatically.
 */
export function createGithubStore(cfg) {
  const { token, repo, branch, dataPath, uploadsDir } = cfg.github;
  let cache = null; // { data, at }

  function encodePath(p) {
    return p.split('/').filter(Boolean).map(encodeURIComponent).join('/');
  }

  async function github(method, apiPath, body) {
    return fetch(`${API}${apiPath}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'samarth-portfolio-api',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async function getFile(p) {
    const res = await github('GET', `/repos/${repo}/contents/${encodePath(p)}?ref=${encodeURIComponent(branch)}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      const text = (await res.text()).slice(0, 200);
      throw new Error(`GitHub GET ${p} failed (HTTP ${res.status}): ${text}`);
    }
    const json = await res.json();
    return { sha: json.sha, buffer: Buffer.from(json.content || '', 'base64') };
  }

  async function putFile(p, buffer, message) {
    let lastError = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      const existing = await getFile(p);
      const res = await github('PUT', `/repos/${repo}/contents/${encodePath(p)}`, {
        message,
        content: buffer.toString('base64'),
        branch,
        ...(existing ? { sha: existing.sha } : {}),
      });
      if (res.ok) return res.json();
      const text = (await res.text()).slice(0, 200);
      lastError = `HTTP ${res.status}: ${text}`;
      // SHA mismatch / conflict: re-read and retry.
      if (res.status === 409 || res.status === 422) {
        await new Promise(r => setTimeout(r, 300 + attempt * 400));
        continue;
      }
      throw new Error(`GitHub PUT ${p} failed (${lastError})`);
    }
    throw new Error(`GitHub PUT ${p} failed after retries (${lastError})`);
  }

  async function getPortfolio({ fresh = false } = {}) {
    if (!fresh && cache && Date.now() - cache.at < 15000) return cache.data;
    const file = await getFile(dataPath);
    let data = { projects: [], certificates: [] };
    if (file) {
      let parsed;
      try {
        parsed = JSON.parse(file.buffer.toString('utf8'));
      } catch {
        throw new Error(`GitHub data file ${repo}@${branch}:${dataPath} is not valid JSON`);
      }
      data = {
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      };
    }
    cache = { data, at: Date.now() };
    return data;
  }

  async function savePortfolio(data) {
    const payload = {
      projects: data.projects,
      certificates: data.certificates,
      updatedAt: new Date().toISOString(),
    };
    const buffer = Buffer.from(JSON.stringify(payload, null, 2) + '\n', 'utf8');
    await putFile(dataPath, buffer, 'content: update projects and certificates');
    cache = { data: payload, at: Date.now() };
    return payload;
  }

  async function saveImage({ buffer, ext, prefix }) {
    const safePrefix = String(prefix || 'image').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'image';
    const filename = `${safePrefix}-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
    const filePath = `${uploadsDir.replace(/\/+$/g, '')}/${filename}`;
    await putFile(filePath, buffer, `content: upload image ${filename}`);
    return {
      path: filePath,
      url: new URL(filePath, cfg.siteBaseUrl).href,
      filename,
    };
  }

  return { mode: 'github', repo, branch, getPortfolio, savePortfolio, saveImage };
}
