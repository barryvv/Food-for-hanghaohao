import type { NextApiRequest, NextApiResponse } from 'next';

export function requireFields(
  body: Record<string, unknown>,
  fields: string[],
): string | null {
  for (const field of fields) {
    const value = body[field];
    if (typeof value !== 'string' || !value.trim()) {
      return `${field} 不能为空`;
    }
  }
  return null;
}

export function readJsonBody(req: NextApiRequest): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') return req.body as Record<string, unknown>;
  return {};
}

export function sendJson(res: NextApiResponse, status: number, body: unknown) {
  res.status(status).setHeader('Cache-Control', 'no-store');
  res.json(body);
}

export function allowCors(res: NextApiResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
}

export function handleOptions(req: NextApiRequest, res: NextApiResponse): boolean {
  allowCors(res);
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }
  return false;
}
