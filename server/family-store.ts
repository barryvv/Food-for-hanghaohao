import { sql } from './db';
import { emptyDocument, mergeDocuments, sanitizeDocument, type HouseholdDocument } from './family-merge';

export type HouseholdRow = {
  id: string;
  inviteCode: string;
  name: string;
  document: HouseholdDocument;
  updatedAt: string;
  createdAt: string;
};

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function inviteCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

function mapRow(row: {
  id: string;
  inviteCode: string;
  name: string;
  document: unknown;
  updatedAt: string | Date;
  createdAt: string | Date;
}): HouseholdRow {
  return {
    id: row.id,
    inviteCode: row.inviteCode,
    name: row.name,
    document: sanitizeDocument(row.document),
    updatedAt: new Date(row.updatedAt).toISOString(),
    createdAt: new Date(row.createdAt).toISOString(),
  };
}

export async function createHousehold(input: {
  deviceId: string;
  displayName: string;
  householdName: string;
  document: unknown;
}): Promise<HouseholdRow> {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = inviteCode();
    const id = createId('h');
    const now = new Date().toISOString();
    const document = sanitizeDocument(input.document);
    try {
      await sql(
        `INSERT INTO households (id, invite_code, name, document, updated_at, created_at)
         VALUES ($1, $2, $3, $4::jsonb, $5::timestamptz, $5::timestamptz)`,
        [id, code, input.householdName, JSON.stringify(document), now],
      );
      await sql(
        `INSERT INTO devices (id, household_id, display_name, last_seen)
         VALUES ($1, $2, $3, $4::timestamptz)
         ON CONFLICT (id) DO UPDATE SET
           household_id = EXCLUDED.household_id,
           display_name = EXCLUDED.display_name,
           last_seen = EXCLUDED.last_seen`,
        [input.deviceId, id, input.displayName, now],
      );
      return {
        id,
        inviteCode: code,
        name: input.householdName,
        document,
        updatedAt: now,
        createdAt: now,
      };
    } catch (error) {
      const codeName = error && typeof error === 'object' && 'code' in error ? String((error as { code: unknown }).code) : '';
      if (codeName === '23505') continue;
      throw error;
    }
  }
  throw new Error('没法生成邀请码，请再试一次');
}

export async function findByInvite(code: string): Promise<HouseholdRow | null> {
  const rows = await sql<{
    id: string;
    inviteCode: string;
    name: string;
    document: unknown;
    updatedAt: string | Date;
    createdAt: string | Date;
  }>(
    `SELECT id, invite_code AS "inviteCode", name, document,
            updated_at AS "updatedAt", created_at AS "createdAt"
     FROM households WHERE invite_code = $1`,
    [code.trim().toUpperCase()],
  );
  const row = rows[0];
  return row ? mapRow(row) : null;
}

export async function touchDevice(deviceId: string, householdId: string, displayName: string): Promise<void> {
  const now = new Date().toISOString();
  await sql(
    `INSERT INTO devices (id, household_id, display_name, last_seen)
     VALUES ($1, $2, $3, $4::timestamptz)
     ON CONFLICT (id) DO UPDATE SET
       household_id = EXCLUDED.household_id,
       display_name = EXCLUDED.display_name,
       last_seen = EXCLUDED.last_seen`,
    [deviceId, householdId, displayName, now],
  );
}

export async function saveMerged(householdId: string, localDocument: unknown): Promise<HouseholdRow | null> {
  const current = await sql<{
    id: string;
    inviteCode: string;
    name: string;
    document: unknown;
    updatedAt: string | Date;
    createdAt: string | Date;
  }>(
    `SELECT id, invite_code AS "inviteCode", name, document,
            updated_at AS "updatedAt", created_at AS "createdAt"
     FROM households WHERE id = $1`,
    [householdId],
  );
  const row = current[0];
  if (!row) return null;
  const merged = mergeDocuments(row.document, localDocument);
  const now = new Date().toISOString();
  await sql(`UPDATE households SET document = $2::jsonb, updated_at = $3::timestamptz WHERE id = $1`, [
    householdId,
    JSON.stringify(merged),
    now,
  ]);
  return {
    id: row.id,
    inviteCode: row.inviteCode,
    name: row.name,
    document: merged,
    updatedAt: now,
    createdAt: new Date(row.createdAt).toISOString(),
  };
}

export function envelope(row: HouseholdRow) {
  return {
    householdId: row.id,
    inviteCode: row.inviteCode,
    householdName: row.name,
    document: row.document ?? emptyDocument(),
    serverUpdatedAt: row.updatedAt,
  };
}
