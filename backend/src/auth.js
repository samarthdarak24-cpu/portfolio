import crypto from 'node:crypto';

export function createAuth({ password, secret, ttlSeconds }) {
  const effectiveSecret = secret || crypto.createHash('sha256').update(`portfolio-admin:${password || ''}`).digest('hex');
  const passwordHash = crypto.createHash('sha256').update(String(password || '')).digest();
  const passwordConfigured = Boolean(password);

  function passwordMatches(input) {
    if (!passwordConfigured) return false;
    const candidate = crypto.createHash('sha256').update(String(input || '')).digest();
    return crypto.timingSafeEqual(candidate, passwordHash);
  }

  function signature(payload) {
    return crypto.createHmac('sha256', effectiveSecret).update(payload).digest('base64url');
  }

  function issueToken() {
    const now = Math.floor(Date.now() / 1000);
    const expires = now + ttlSeconds;
    const payload = Buffer.from(JSON.stringify({ sub: 'admin', iat: now, exp: expires })).toString('base64url');
    return {
      token: `${payload}.${signature(payload)}`,
      expiresAt: new Date(expires * 1000).toISOString(),
    };
  }

  function verifyToken(token) {
    if (typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payload, sig] = parts;
    const expected = signature(payload);
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    let data;
    try {
      data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    } catch {
      return null;
    }
    if (!data || data.sub !== 'admin') return null;
    if (typeof data.exp !== 'number' || data.exp * 1000 <= Date.now()) return null;
    return data;
  }

  function requireAdmin(req, res, next) {
    const header = req.headers.authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(header);
    const session = match ? verifyToken(match[1].trim()) : null;
    if (!session) {
      res.status(401).json({ ok: false, error: 'Unauthorized. Please log in again.' });
      return;
    }
    req.admin = session;
    next();
  }

  return { passwordConfigured, passwordMatches, issueToken, verifyToken, requireAdmin };
}
