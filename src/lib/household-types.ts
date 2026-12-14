/**
 * 家庭点菜的本地文档。
 * 以后如果要在几台手机之间同步，以这一整份文档为同步单位。
 * 每条记录用 id 区分，用 updatedAt 判断新旧，deletedAt 表示已删除（墓碑，不要物理抹掉）。
 */

export const MEAL_SLOTS = [
  { id: 'breakfast', label: '早餐' },
  { id: 'lunch', label: '午餐' },
  { id: 'dinner', label: '晚餐' },
  { id: 'snack', label: '加餐' },
] as const;

export type MealSlotId = (typeof MEAL_SLOTS)[number]['id'];

export const MEMBER_COLORS = ['#C4452D', '#C47B2B', '#2F7D4A', '#3D6B8C', '#8A4B6A', '#6B5344'] as const;

export const MEMBER_EMOJIS = ['👩', '👨', '👧', '👦', '👵', '👴', '🧒', '👶', '🐱', '🐶', '🍜', '🍚'] as const;

export type FamilyMember = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
};

export type MealOrder = {
  id: string;
  recipeId: string;
  /** 点菜时的菜名。菜谱改名或删掉之后，日程仍能显示。 */
  recipeName: string;
  /** 本地日期 YYYY-MM-DD。 */
  date: string;
  slot: MealSlotId;
  /** 可选的钟点，HH:mm。 */
  time?: string;
  memberId: string;
  note?: string;
  servings: number;
  status: 'planned' | 'made';
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
};

export type ShoppingCheck = {
  id: string;
  rangeStart: string;
  rangeEnd: string;
  itemKey: string;
  checked: boolean;
  updatedAt: string;
};

export type HouseholdDocument = {
  version: 1;
  members: FamilyMember[];
  orders: MealOrder[];
  shoppingChecks: ShoppingCheck[];
};

export function mealSlotLabel(slot: MealSlotId): string {
  return MEAL_SLOTS.find((item) => item.id === slot)?.label ?? slot;
}

export function emptyHousehold(): HouseholdDocument {
  return { version: 1, members: [], orders: [], shoppingChecks: [] };
}
