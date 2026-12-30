import type { NextApiRequest, NextApiResponse } from 'next';

import { allowCors, handleOptions, sendJson } from '../../server/api-helpers';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (handleOptions(req, res)) return;
  allowCors(res);
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }
  const store = process.env.DATABASE_URL?.trim() ? 'postgres' : 'local';
  sendJson(res, 200, { ok: true, store });
}
