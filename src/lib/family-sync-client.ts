import { ensureRemoteDocument, mergeHouseholdDocuments } from '@/lib/household-merge';
import type { HouseholdDocument } from '@/lib/household-types';

export type SyncResult = {
  householdId: string;
  inviteCode: string;
  householdName: string;
  document: HouseholdDocument;
  serverUpdatedAt: string;
};

export type CreateHouseholdInput = {
  apiBaseUrl: string;
  deviceId: string;
  displayName: string;
  householdName: string;
  document: HouseholdDocument;
};

export type JoinHouseholdInput = {
  apiBaseUrl: string;
  deviceId: string;
  displayName: string;
  inviteCode: string;
  document: HouseholdDocument;
};

export type PushPullInput = {
  apiBaseUrl: string;
  deviceId: string;
  displayName: string;
  inviteCode: string;
  document: HouseholdDocument;
};

async function readError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string };
    if (data.error) return data.error;
  } catch {
    // ignore
  }
  return `同步失败（${response.status}）`;
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(await readError(response));
  return (await response.json()) as T;
}

type ApiEnvelope = {
  householdId: string;
  inviteCode: string;
  householdName: string;
  document: unknown;
  serverUpdatedAt: string;
};

function toResult(payload: ApiEnvelope, local: HouseholdDocument): SyncResult {
  const remote = ensureRemoteDocument(payload.document);
  return {
    householdId: payload.householdId,
    inviteCode: payload.inviteCode.toUpperCase(),
    householdName: payload.householdName,
    document: mergeHouseholdDocuments(local, remote),
    serverUpdatedAt: payload.serverUpdatedAt,
  };
}

export async function createSharedHousehold(input: CreateHouseholdInput): Promise<SyncResult> {
  const base = input.apiBaseUrl.replace(/\/$/, '');
  const payload = await postJson<ApiEnvelope>(`${base}/api/households`, {
    deviceId: input.deviceId,
    displayName: input.displayName,
    householdName: input.householdName,
    document: input.document,
  });
  return toResult(payload, input.document);
}

export async function joinSharedHousehold(input: JoinHouseholdInput): Promise<SyncResult> {
  const base = input.apiBaseUrl.replace(/\/$/, '');
  const payload = await postJson<ApiEnvelope>(`${base}/api/households/join`, {
    deviceId: input.deviceId,
    displayName: input.displayName,
    inviteCode: input.inviteCode.trim().toUpperCase(),
    document: input.document,
  });
  return toResult(payload, input.document);
}

export async function syncSharedHousehold(input: PushPullInput): Promise<SyncResult> {
  const base = input.apiBaseUrl.replace(/\/$/, '');
  const payload = await postJson<ApiEnvelope>(`${base}/api/households/sync`, {
    deviceId: input.deviceId,
    displayName: input.displayName,
    inviteCode: input.inviteCode.trim().toUpperCase(),
    document: input.document,
  });
  return toResult(payload, input.document);
}
