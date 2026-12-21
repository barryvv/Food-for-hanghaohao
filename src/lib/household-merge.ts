import { sanitizeHousehold } from '@/lib/household-storage';
import { emptyHousehold, type FamilyMember, type HouseholdDocument, type MealOrder, type ShoppingCheck } from '@/lib/household-types';

function newerStamp(a: string, b: string): boolean {
  return a > b;
}

function mergeById<T extends { id: string; updatedAt: string }>(local: T[], remote: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of local) map.set(item.id, item);
  for (const item of remote) {
    const existing = map.get(item.id);
    if (!existing || newerStamp(item.updatedAt, existing.updatedAt)) {
      map.set(item.id, item);
    }
  }
  return [...map.values()];
}

/** 按 id 合并两份家庭文档；同一条记录取 updatedAt 更新的那份。 */
export function mergeHouseholdDocuments(local: HouseholdDocument, remote: HouseholdDocument): HouseholdDocument {
  const left = sanitizeHousehold(local);
  const right = sanitizeHousehold(remote);
  return {
    version: 1,
    members: mergeById<FamilyMember>(left.members, right.members),
    orders: mergeById<MealOrder>(left.orders, right.orders),
    shoppingChecks: mergeById<ShoppingCheck>(left.shoppingChecks, right.shoppingChecks),
  };
}

export function ensureRemoteDocument(value: unknown): HouseholdDocument {
  if (!value) return emptyHousehold();
  return sanitizeHousehold(value);
}
