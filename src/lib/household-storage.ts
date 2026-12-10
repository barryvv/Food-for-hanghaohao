import AsyncStorage from '@react-native-async-storage/async-storage';

import { isDateKey, parseClock } from '@/lib/dates';
import {
  MEAL_SLOTS,
  emptyHousehold,
  type FamilyMember,
  type HouseholdDocument,
  type MealOrder,
  type MealSlotId,
  type ShoppingCheck,
} from '@/lib/household-types';

export const HOUSEHOLD_KEY = 'jiachang.household.v1';

const SLOTS = new Set<string>(MEAL_SLOTS.map((slot) => slot.id));

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object';
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function stamp(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

function sanitizeMember(value: unknown): FamilyMember | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const name = text(value.name);
  if (!name) return null;
  const now = new Date().toISOString();
  return {
    id: value.id.trim(),
    name,
    emoji: text(value.emoji) ?? '🍜',
    color: text(value.color) ?? '#C4452D',
    createdAt: stamp(value.createdAt, now),
    updatedAt: stamp(value.updatedAt, now),
    deletedAt: text(value.deletedAt),
  };
}

function sanitizeOrder(value: unknown): MealOrder | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const recipeId = text(value.recipeId);
  const recipeName = text(value.recipeName);
  const date = text(value.date);
  const slot = text(value.slot);
  const memberId = text(value.memberId);
  if (!recipeId || !recipeName || !date || !isDateKey(date) || !slot || !SLOTS.has(slot) || !memberId) return null;
  if (typeof value.servings !== 'number' || !Number.isFinite(value.servings) || value.servings <= 0) return null;
  if (value.status !== 'planned' && value.status !== 'made') return null;
  const time = text(value.time);
  const clock = time ? parseClock(time) : '';
  if (clock === null) return null;
  const now = new Date().toISOString();
  return {
    id: value.id.trim(),
    recipeId,
    recipeName,
    date,
    slot: slot as MealSlotId,
    time: clock || undefined,
    memberId,
    note: text(value.note),
    servings: Math.round(value.servings),
    status: value.status,
    createdAt: stamp(value.createdAt, now),
    updatedAt: stamp(value.updatedAt, now),
    deletedAt: text(value.deletedAt),
  };
}

function sanitizeCheck(value: unknown): ShoppingCheck | null {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const rangeStart = text(value.rangeStart);
  const rangeEnd = text(value.rangeEnd);
  const itemKey = text(value.itemKey);
  if (!rangeStart || !isDateKey(rangeStart) || !rangeEnd || !isDateKey(rangeEnd) || !itemKey) return null;
  if (typeof value.checked !== 'boolean') return null;
  return {
    id: value.id.trim(),
    rangeStart,
    rangeEnd,
    itemKey,
    checked: value.checked,
    updatedAt: stamp(value.updatedAt, new Date().toISOString()),
  };
}

export function sanitizeHousehold(value: unknown): HouseholdDocument {
  if (!isRecord(value)) return emptyHousehold();
  const members = Array.isArray(value.members) ? value.members.map(sanitizeMember).filter((item): item is FamilyMember => item !== null) : [];
  const orders = Array.isArray(value.orders) ? value.orders.map(sanitizeOrder).filter((item): item is MealOrder => item !== null) : [];
  const shoppingChecks = Array.isArray(value.shoppingChecks)
    ? value.shoppingChecks.map(sanitizeCheck).filter((item): item is ShoppingCheck => item !== null)
    : [];
  return { version: 1, members, orders, shoppingChecks };
}

export async function loadHousehold(): Promise<HouseholdDocument> {
  try {
    const raw = await AsyncStorage.getItem(HOUSEHOLD_KEY);
    if (!raw) return emptyHousehold();
    return sanitizeHousehold(JSON.parse(raw) as unknown);
  } catch {
    return emptyHousehold();
  }
}

export async function saveHousehold(document: HouseholdDocument): Promise<void> {
  await AsyncStorage.setItem(HOUSEHOLD_KEY, JSON.stringify(document));
}
