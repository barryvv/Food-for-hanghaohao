import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { createStore, emptyDocument, sanitizeDocument } from './lib/store.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const PUBLIC_DIR = path.join(__dirname, 'public');

const store = await createStore();
const storeKind = process.env.DATABASE_URL ? 'postgres' : 'local';

function sendJson(res, status, body) {
  const raw = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(raw),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  });
  res.end(raw);
}

function sendText(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
  });
  res.end(body);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (chunks.length === 0) return {};
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}

function requireFields(body, fields) {
  for (const field of fields) {
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      return `${field} 不能为空`;
    }
  }
  return null;
}

function envelope(row) {
  return {
    householdId: row.id,
    inviteCode: row.inviteCode,
    householdName: row.name,
    document: row.document ?? emptyDocument(),
    serverUpdatedAt: row.updatedAt,
  };
}

function contentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.js')) return 'text/javascript; charset=utf-8';
  if (filePath.endsWith('.svg')) return 'image/svg+xml';
  return 'application/octet-stream';
}

async function handleApi(req, res, url) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Accept',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    });
    res.end();
    return;
  }

  if (url.pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, store: storeKind });
    return;
  }

  if (url.pathname === '/api/households' && req.method === 'POST') {
    const body = await readBody(req);
    const missing = requireFields(body, ['deviceId', 'displayName']);
    if (missing) {
      sendJson(res, 400, { error: missing });
      return;
    }
    const householdName = (body.householdName || '我们家').toString().trim() || '我们家';
    const document = sanitizeDocument(body.document);
    const row = await store.createHousehold({
      deviceId: body.deviceId.trim(),
      displayName: body.displayName.trim(),
      householdName,
      document,
    });
    sendJson(res, 200, envelope(row));
    return;
  }

  if (url.pathname === '/api/households/join' && req.method === 'POST') {
    const body = await readBody(req);
    const missing = requireFields(body, ['deviceId', 'displayName', 'inviteCode']);
    if (missing) {
      sendJson(res, 400, { error: missing });
      return;
    }
    const existing = await store.findByInvite(body.inviteCode);
    if (!existing) {
      sendJson(res, 404, { error: '找不到这个邀请码' });
      return;
    }
    const merged = await store.saveMerged(existing.id, sanitizeDocument(body.document));
    await store.touchDevice(body.deviceId.trim(), existing.id, body.displayName.trim());
    sendJson(res, 200, envelope(merged ?? existing));
    return;
  }

  if (url.pathname === '/api/households/sync' && req.method === 'POST') {
    const body = await readBody(req);
    const missing = requireFields(body, ['deviceId', 'displayName', 'inviteCode']);
    if (missing) {
      sendJson(res, 400, { error: missing });
      return;
    }
    const existing = await store.findByInvite(body.inviteCode);
    if (!existing) {
      sendJson(res, 404, { error: '找不到这个邀请码，可能家庭已解散' });
      return;
    }
    const merged = await store.saveMerged(existing.id, sanitizeDocument(body.document));
    await store.touchDevice(body.deviceId.trim(), existing.id, body.displayName.trim());
    sendJson(res, 200, envelope(merged ?? existing));
    return;
  }

  sendJson(res, 404, { error: '没有这个接口' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
      return;
    }

    let filePath = path.join(PUBLIC_DIR, url.pathname === '/' ? 'index.html' : url.pathname);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      sendText(res, 403, 'Forbidden');
      return;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
    const body = fs.readFileSync(filePath);
    res.writeHead(200, {
      'Content-Type': contentType(filePath),
      'Content-Length': body.length,
      'Access-Control-Allow-Origin': '*',
    });
    res.end(body);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: error instanceof Error ? error.message : '服务器出错' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[family-api] listening on http://127.0.0.1:${PORT}`);
});
