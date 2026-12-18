import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../src/app.js';

const PNG_1X1 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

async function startTestServer() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-api-test-'));
  const env = {
    ADMIN_PASSWORD: 'test-admin-pass',
    TOKEN_SECRET: 'test-token-secret',
    LOCAL_DATA_FILE: path.join(dir, 'portfolio.json'),
    LOCAL_UPLOADS_DIR: path.join(dir, 'uploads'),
    GITHUB_TOKEN: '',
  };
  const app = createApp(env);
  const server = await new Promise(resolve => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const api = async (method, url, { token, body } = {}) => {
    const res = await fetch(base + url, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    let json = null;
    try {
      json = await res.json();
    } catch {
      /* non-JSON */
    }
    return { status: res.status, json, headers: res.headers };
  };
  return { dir, server, base, api, env };
}

test('portfolio API end-to-end with local storage', async t => {
  const ctx = await startTestServer();
  t.after(() => new Promise(resolve => ctx.server.close(resolve)));
  const { api, dir, base } = ctx;

  // Health + public empty content
  let r = await api('GET', '/api/health');
  assert.equal(r.status, 200);
  assert.equal(r.json.ok, true);
  assert.equal(r.json.storage, 'local');
  assert.equal(r.headers.get('access-control-allow-origin'), '*');

  r = await api('GET', '/api/portfolio');
  assert.equal(r.status, 200);
  assert.deepEqual(r.json.projects, []);
  assert.deepEqual(r.json.certificates, []);

  // Auth required for admin endpoints
  r = await api('PUT', '/api/admin/portfolio', { body: { projects: [], certificates: [] } });
  assert.equal(r.status, 401);
  r = await api('GET', '/api/admin/portfolio');
  assert.equal(r.status, 401);
  r = await api('POST', '/api/admin/upload', { body: { dataUrl: PNG_1X1 } });
  assert.equal(r.status, 401);

  // Login: wrong password then right password
  r = await api('POST', '/api/admin/login', { body: { password: 'nope' } });
  assert.equal(r.status, 401);
  r = await api('POST', '/api/admin/login', { body: { password: 'test-admin-pass' } });
  assert.equal(r.status, 200);
  assert.ok(r.json.token);
  assert.ok(r.json.expiresAt);
  const token = r.json.token;

  // Bad token rejected
  r = await api('GET', '/api/admin/portfolio', { token: token + 'x' });
  assert.equal(r.status, 401);

  // Validation: javascript: URL rejected, missing title rejected, non-array rejected
  r = await api('PUT', '/api/admin/portfolio', {
    token,
    body: { projects: [{ title: 'Bad', githubUrl: 'javascript:alert(1)' }], certificates: [] },
  });
  assert.equal(r.status, 400);
  assert.match(r.json.error, /githubUrl/);

  r = await api('PUT', '/api/admin/portfolio', {
    token,
    body: { projects: [{ points: ['no title'] }], certificates: [] },
  });
  assert.equal(r.status, 400);
  assert.match(r.json.error, /title is required/);

  r = await api('PUT', '/api/admin/portfolio', {
    token,
    body: { projects: 'not-an-array', certificates: [] },
  });
  assert.equal(r.status, 400);

  // Valid save: duplicate titles get unique ids; empty optional fields cleaned
  const payload = {
    projects: [
      {
        title: 'Test Project One',
        category: 'ai',
        tech: ['React', ' Node.js ', ''],
        points: ['First point', '', 'Second point'],
        cover: 'assets/projects/test-cover.svg',
        githubUrl: 'https://github.com/example/test-one',
        liveUrl: 'https://example.com/demo',
        extraIgnoredField: 'should not be stored',
      },
      {
        title: 'Test Project One',
        category: 'not-a-category',
        githubUrl: '',
      },
    ],
    certificates: [
      {
        title: 'Full Stack Certificate',
        issuer: 'Coursera',
        date: '2026',
        description: 'Completed course',
        image: 'assets/uploads/cert.png',
        credentialUrl: 'https://coursera.org/verify/ABC123',
      },
      {
        title: 'No Image Award',
        issuer: '',
        image: '',
      },
    ],
  };
  r = await api('PUT', '/api/admin/portfolio', { token, body: payload });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  assert.equal(r.json.ok, true);
  assert.equal(r.json.projects.length, 2);
  assert.equal(r.json.projects[0].id, 'test-project-one');
  assert.equal(r.json.projects[1].id, 'test-project-one-2');
  assert.deepEqual(r.json.projects[0].tech, ['React', 'Node.js']);
  assert.deepEqual(r.json.projects[0].points, ['First point', 'Second point']);
  assert.equal(r.json.projects[1].category, 'web');
  assert.equal(r.json.projects[0].extraIgnoredField, undefined);
  assert.equal(r.json.certificates.length, 2);
  assert.equal(r.json.certificates[0].id, 'full-stack-certificate');
  assert.equal(r.json.certificates[1].image, '');

  // Public read reflects saved data (persisted to disk)
  r = await api('GET', '/api/portfolio');
  assert.equal(r.status, 200);
  assert.equal(r.json.projects.length, 2);
  assert.equal(r.json.certificates.length, 2);
  const onDisk = JSON.parse(await fs.readFile(path.join(dir, 'portfolio.json'), 'utf8'));
  assert.equal(onDisk.projects.length, 2);
  assert.equal(onDisk.certificates.length, 2);
  assert.ok(onDisk.updatedAt);

  // Admin read returns raw saved data
  r = await api('GET', '/api/admin/portfolio', { token });
  assert.equal(r.status, 200);
  assert.equal(r.json.projects.length, 2);

  // Upload: rejects non-image data and fake image bytes, accepts a real PNG
  r = await api('POST', '/api/admin/upload', { token, body: { dataUrl: 'data:text/html;base64,PHNjcmlwdD4=' } });
  assert.equal(r.status, 400);
  r = await api('POST', '/api/admin/upload', { token, body: { dataUrl: 'data:image/png;base64,' + Buffer.from('not a png').toString('base64') } });
  assert.equal(r.status, 400);

  r = await api('POST', '/api/admin/upload', { token, body: { kind: 'certificates', filename: 'award.png', dataUrl: PNG_1X1 } });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  assert.match(r.json.path, /^uploads\/certificates-[a-z0-9]+-[a-f0-9]+\.png$/);
  assert.ok(r.json.url.endsWith(r.json.path));

  // Uploaded image is served in local mode
  const imgRes = await fetch(`${base}/${r.json.path}`);
  assert.equal(imgRes.status, 200);
  const bytes = Buffer.from(await imgRes.arrayBuffer());
  assert.equal(bytes.subarray(0, 4).toString('hex'), '89504e47');

  // CORS preflight
  const pre = await fetch(base + '/api/admin/portfolio', { method: 'OPTIONS' });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get('access-control-allow-methods'), 'GET,POST,PUT,OPTIONS');
});

test('login is rate limited after repeated failures', async t => {
  const ctx = await startTestServer();
  t.after(() => new Promise(resolve => ctx.server.close(resolve)));
  const { api } = ctx;
  for (let i = 0; i < 10; i++) {
    const r = await api('POST', '/api/admin/login', { body: { password: 'wrong' } });
    assert.equal(r.status, 401);
  }
  const blocked = await api('POST', '/api/admin/login', { body: { password: 'test-admin-pass' } });
  assert.equal(blocked.status, 429);
});

test('login returns 503 when ADMIN_PASSWORD is not configured', async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'portfolio-api-test-'));
  const app = createApp({ ADMIN_PASSWORD: '', LOCAL_DATA_FILE: path.join(dir, 'x.json'), LOCAL_UPLOADS_DIR: path.join(dir, 'u'), GITHUB_TOKEN: '' });
  const server = await new Promise(resolve => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
  t.after(() => new Promise(resolve => server.close(resolve)));
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'anything' }),
  });
  assert.equal(res.status, 503);
});
