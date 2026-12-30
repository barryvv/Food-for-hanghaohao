import type { NextApiRequest, NextApiResponse } from 'next';

import { allowCors, handleOptions, readJsonBody, requireFields, sendJson } from '../../../server/api-helpers';
import { envelope, findByInvite, saveMerged, touchDevice } from '../../../server/family-store';
import { sanitizeDocument } from '../../../server/family-merge';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (handleOptions(req, res)) return;
  allowCors(res);
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  try {
    const body = readJsonBody(req);
    const missing = requireFields(body, ['deviceId', 'displayName', 'inviteCode']);
    if (missing) {
      sendJson(res, 400, { error: missing });
      return;
    }
    const existing = await findByInvite(String(body.inviteCode));
    if (!existing) {
      sendJson(res, 404, { error: '找不到这个邀请码，可能家庭已解散' });
      return;
    }
    const merged = await saveMerged(existing.id, sanitizeDocument(body.document));
    await touchDevice(String(body.deviceId).trim(), existing.id, String(body.displayName).trim());
    sendJson(res, 200, envelope(merged ?? existing));
  } catch (error) {
    sendJson(res, 500, { error: error instanceof Error ? error.message : '服务器出错' });
  }
}
