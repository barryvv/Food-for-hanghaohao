import type { NextApiRequest, NextApiResponse } from 'next';

import { allowCors, handleOptions, readJsonBody, requireFields, sendJson } from '../../../server/api-helpers';
import { createHousehold, envelope } from '../../../server/family-store';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (handleOptions(req, res)) return;
  allowCors(res);
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  try {
    const body = readJsonBody(req);
    const missing = requireFields(body, ['deviceId', 'displayName']);
    if (missing) {
      sendJson(res, 400, { error: missing });
      return;
    }
    const householdName =
      (typeof body.householdName === 'string' && body.householdName.trim()) || '我们家';
    const row = await createHousehold({
      deviceId: String(body.deviceId).trim(),
      displayName: String(body.displayName).trim(),
      householdName,
      document: body.document,
    });
    sendJson(res, 200, envelope(row));
  } catch (error) {
    sendJson(res, 500, { error: error instanceof Error ? error.message : '服务器出错' });
  }
}
