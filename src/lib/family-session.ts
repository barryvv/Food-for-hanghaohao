import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export const FAMILY_SESSION_KEY = 'jiachang.familySession.v1';

export type FamilySession = {
  deviceId: string;
  displayName: string;
  householdId: string;
  inviteCode: string;
  householdName: string;
  apiBaseUrl: string;
  joinedAt: string;
  lastSyncedAt?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object';
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

export function sanitizeFamilySession(value: unknown): FamilySession | null {
  if (!isRecord(value)) return null;
  const deviceId = text(value.deviceId);
  const displayName = text(value.displayName);
  const householdId = text(value.householdId);
  const inviteCode = text(value.inviteCode);
  const householdName = text(value.householdName);
  const apiBaseUrl = text(value.apiBaseUrl);
  const joinedAt = text(value.joinedAt);
  if (!deviceId || !displayName || !householdId || !inviteCode || !householdName || !apiBaseUrl || !joinedAt) {
    return null;
  }
  return {
    deviceId,
    displayName,
    householdId,
    inviteCode: inviteCode.toUpperCase(),
    householdName,
    apiBaseUrl: apiBaseUrl.replace(/\/$/, ''),
    joinedAt,
    lastSyncedAt: text(value.lastSyncedAt),
  };
}

export async function loadFamilySession(): Promise<FamilySession | null> {
  try {
    const raw = await AsyncStorage.getItem(FAMILY_SESSION_KEY);
    if (!raw) return null;
    return sanitizeFamilySession(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export async function saveFamilySession(session: FamilySession): Promise<void> {
  await AsyncStorage.setItem(FAMILY_SESSION_KEY, JSON.stringify(session));
}

export async function clearFamilySession(): Promise<void> {
  await AsyncStorage.removeItem(FAMILY_SESSION_KEY);
}

export function createDeviceId(): string {
  return `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/** 默认同步服务地址。可被会话里的 apiBaseUrl 或环境变量覆盖。 */
export function defaultFamilyApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_FAMILY_API_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  // Web 发布版与 API 同域：默认用当前站点，无需手动填同步地址。
  if (Platform.OS === 'web' && typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/$/, '');
  }
  // 原生本地开发：family-api 默认 8787
  return 'http://127.0.0.1:8787';
}
