import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { emptyDocument, mergeDocuments, sanitizeDocument } from './merge.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', '.data', 'households.json');

function createId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function inviteCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

class MemoryStore {
  constructor() {
    this.households = new Map();
    this.devices = new Map();
    this.loadFile();
  }

  loadFile() {
    try {
      if (!fs.existsSync(DATA_FILE)) return;
      const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      for (const row of raw.households ?? []) this.households.set(row.id, row);
      for (const row of raw.devices ?? []) this.devices.set(row.id, row);
    } catch {
      // ignore corrupt local cache
    }
  }

  persistFile() {
    try {
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(
          {
            households: [...this.households.values()],
            devices: [...this.devices.values()],
          },
          null,
          2,
        ),
      );
    } catch {
      // disk may be ephemeral in hosting
    }
  }

  async createHousehold({ deviceId, displayName, householdName, document }) {
    let code = inviteCode();
    while ([...this.households.values()].some((row) => row.inviteCode === code)) code = inviteCode();
    const now = new Date().toISOString();
    const id = createId('h');
    const row = {
      id,
      inviteCode: code,
      name: householdName,
      document: sanitizeDocument(document),
      updatedAt: now,
      createdAt: now,
    };
    this.households.set(id, row);
    this.devices.set(deviceId, {
      id: deviceId,
      householdId: id,
      displayName,
      lastSeen: now,
    });
    this.persistFile();
    return row;
  }

  async findByInvite(code) {
    const normalized = code.trim().toUpperCase();
    return [...this.households.values()].find((row) => row.inviteCode === normalized) ?? null;
  }

  async touchDevice(deviceId, householdId, displayName) {
    const now = new Date().toISOString();
    this.devices.set(deviceId, { id: deviceId, householdId, displayName, lastSeen: now });
    this.persistFile();
  }

  async saveMerged(householdId, localDocument) {
    const row = this.households.get(householdId);
    if (!row) return null;
    const merged = mergeDocuments(row.document, localDocument);
    const now = new Date().toISOString();
    const next = { ...row, document: merged, updatedAt: now };
    this.households.set(householdId, next);
    this.persistFile();
    return next;
  }
}

class PostgresStore {
  constructor(pool) {
    this.pool = pool;
  }

  async createHousehold({ deviceId, displayName, householdName, document }) {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const code = inviteCode();
      const id = createId('h');
      const now = new Date().toISOString();
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        await client.query(
          `INSERT INTO households (id, invite_code, name, document, updated_at, created_at)
           VALUES ($1, $2, $3, $4::jsonb, $5, $5)`,
          [id, code, householdName, JSON.stringify(sanitizeDocument(document)), now],
        );
        await client.query(
          `INSERT INTO devices (id, household_id, display_name, last_seen)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (id) DO UPDATE SET household_id = EXCLUDED.household_id, display_name = EXCLUDED.display_name, last_seen = EXCLUDED.last_seen`,
          [deviceId, id, displayName, now],
        );
        await client.query('COMMIT');
        return {
          id,
          inviteCode: code,
          name: householdName,
          document: sanitizeDocument(document),
          updatedAt: now,
          createdAt: now,
        };
      } catch (error) {
        await client.query('ROLLBACK');
        if (error && error.code === '23505') continue;
        throw error;
      } finally {
        client.release();
      }
    }
    throw new Error('没法生成邀请码，请再试一次');
  }

  async findByInvite(code) {
    const result = await this.pool.query(
      `SELECT id, invite_code AS "inviteCode", name, document, updated_at AS "updatedAt", created_at AS "createdAt"
       FROM households WHERE invite_code = $1`,
      [code.trim().toUpperCase()],
    );
    const row = result.rows[0];
    if (!row) return null;
    return {
      ...row,
      document: sanitizeDocument(row.document),
      updatedAt: new Date(row.updatedAt).toISOString(),
      createdAt: new Date(row.createdAt).toISOString(),
    };
  }

  async touchDevice(deviceId, householdId, displayName) {
    const now = new Date().toISOString();
    await this.pool.query(
      `INSERT INTO devices (id, household_id, display_name, last_seen)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO UPDATE SET household_id = EXCLUDED.household_id, display_name = EXCLUDED.display_name, last_seen = EXCLUDED.last_seen`,
      [deviceId, householdId, displayName, now],
    );
  }

  async saveMerged(householdId, localDocument) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const current = await client.query(
        `SELECT id, invite_code AS "inviteCode", name, document, updated_at AS "updatedAt", created_at AS "createdAt"
         FROM households WHERE id = $1 FOR UPDATE`,
        [householdId],
      );
      const row = current.rows[0];
      if (!row) {
        await client.query('ROLLBACK');
        return null;
      }
      const merged = mergeDocuments(row.document, localDocument);
      const now = new Date().toISOString();
      await client.query(`UPDATE households SET document = $2::jsonb, updated_at = $3 WHERE id = $1`, [
        householdId,
        JSON.stringify(merged),
        now,
      ]);
      await client.query('COMMIT');
      return {
        id: row.id,
        inviteCode: row.inviteCode,
        name: row.name,
        document: merged,
        updatedAt: now,
        createdAt: new Date(row.createdAt).toISOString(),
      };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

export async function createStore() {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    const { default: pg } = await import('pg');
    const pool = new pg.Pool({ connectionString: databaseUrl, ssl: databaseUrl.includes('localhost') ? false : { rejectUnauthorized: false } });
    // Ensure schema exists for local postgres without migration runner
    await pool.query(`
      CREATE TABLE IF NOT EXISTS households (
        id TEXT PRIMARY KEY,
        invite_code TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        document JSONB NOT NULL DEFAULT '{}'::jsonb,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS devices (
        id TEXT PRIMARY KEY,
        household_id TEXT NOT NULL REFERENCES households(id) ON DELETE CASCADE,
        display_name TEXT NOT NULL,
        last_seen TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    console.log('[family-api] using Postgres store');
    return new PostgresStore(pool);
  }
  console.log('[family-api] using local file/memory store');
  return new MemoryStore();
}

export { emptyDocument, sanitizeDocument, mergeDocuments };
