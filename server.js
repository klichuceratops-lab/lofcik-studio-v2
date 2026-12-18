import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com;",
};

function resolveFilePath(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalized = path.posix.normalize(decoded);
  if (normalized.includes('..')) return null;

  let relPath = normalized.replace(/^\/+/, '');
  if (relPath === 'lofcik-studio-v2' || relPath.startsWith('lofcik-studio-v2/')) {
    relPath = relPath.slice('lofcik-studio-v2'.length).replace(/^\/+/, '');
  }
  const candidates = [];

  if (!relPath) {
    candidates.push(path.join(DIST_DIR, 'index.html'));
  } else {
    candidates.push(path.join(DIST_DIR, relPath));
    candidates.push(path.join(DIST_DIR, relPath, 'index.html'));
    candidates.push(path.join(DIST_DIR, `${relPath}.html`));
  }

  for (const candidate of candidates) {
    if (!candidate.startsWith(DIST_DIR)) continue;
    try {
      const stat = fs.statSync(candidate);
      if (stat.isFile()) return candidate;
    } catch {
      // Try next candidate
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS });
    res.end('Method Not Allowed');
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const filePath = resolveFilePath(parsedUrl.pathname);

  if (filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isImmutable =
      filePath.includes(`${path.sep}_astro${path.sep}`) ||
      ['.webp', '.woff2', '.svg', '.png', '.jpg'].includes(ext);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': isImmutable
        ? 'public, max-age=31536000, immutable'
        : ext === '.html'
          ? 'no-cache'
          : 'public, max-age=300, must-revalidate',
      ...SECURITY_HEADERS,
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  const notFoundPath = path.join(DIST_DIR, '404.html');
  res.writeHead(404, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
    ...SECURITY_HEADERS,
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  if (fs.existsSync(notFoundPath)) {
    fs.createReadStream(notFoundPath).pipe(res);
  } else {
    res.end('404 Not Found');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Lofcik Studio server running at http://localhost:${PORT}`);
});
