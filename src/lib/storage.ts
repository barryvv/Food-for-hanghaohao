import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Amount, Difficulty, Ingredient, IngredientGroup, Quantity, UserRecipe } from '@/data/types';
import { DIFFICULTIES } from '@/data/types';

export const USER_RECIPES_KEY = 'jiachang.userRecipes.v1';
export const THEME_KEY = 'jiachang.theme.v1';

function sanitizeQuantity(value: unknown): Quantity | null {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
  if (Array.isArray(value) && value.length >= 2) {
    const start = value[0];
    const end = value[1];
    if (typeof start === 'number' && typeof end === 'number' && start > 0 && end > 0) {
      return start <= end ? [start, end] : [end, start];
    }
  }
  return null;
}

function sanitizeAmount(value: unknown): Amount | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const amount = value as { quantity?: unknown; unit?: unknown };
  if (typeof amount.unit !== 'string' || !amount.unit.trim()) return undefined;
  const quantity = sanitizeQuantity(amount.quantity);
  if (!quantity) return undefined;
  return { quantity, unit: amount.unit.trim() };
}

function sanitizeIngredient(value: unknown): Ingredient | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (typeof item.name !== 'string' || !item.name.trim()) return null;

  let alternative: Ingredient['alternative'];
  if (item.alternative && typeof item.alternative === 'object') {
    const alt = item.alternative as { name?: unknown; amount?: unknown };
    if (typeof alt.name === 'string' && alt.name.trim()) {
      alternative = { name: alt.name.trim(), amount: sanitizeAmount(alt.amount) };
    }
  }

  return {
    name: item.name.trim(),
    amount: sanitizeAmount(item.amount),
    approx: sanitizeAmount(item.approx),
    note: typeof item.note === 'string' && item.note.trim() ? item.note.trim() : undefined,
    optional: item.optional === true ? true : undefined,
    alternative,
  };
}

function sanitizeGroups(value: unknown): IngredientGroup[] {
  if (!Array.isArray(value)) return [];
  const groups: IngredientGroup[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') continue;
    const group = entry as { name?: unknown; items?: unknown };
    const items = Array.isArray(group.items)
      ? group.items
          .map(sanitizeIngredient)
          .filter((item): item is Ingredient => item !== null)
      : [];
    if (items.length === 0) continue;
    groups.push({
      name: typeof group.name === 'string' && group.name.trim() ? group.name.trim() : '食材',
      items,
    });
  }
  return groups;
}

export function sanitizeUserRecipe(value: unknown): UserRecipe | null {
  if (!value || typeof value !== 'object') return null;
  const recipe = value as Record<string, unknown>;
  if (typeof recipe.id !== 'string' || !recipe.id.trim()) return null;
  if (typeof recipe.name !== 'string' || !recipe.name.trim()) return null;
  if (typeof recipe.category !== 'string' || !recipe.category.trim()) return null;
  if (typeof recipe.servings !== 'number' || !Number.isFinite(recipe.servings) || recipe.servings <= 0) {
    return null;
  }
  if (typeof recipe.totalMinutes !== 'number' || recipe.totalMinutes <= 0) return null;
  if (typeof recipe.activeMinutes !== 'number' || recipe.activeMinutes < 0) return null;
  if (typeof recipe.difficulty !== 'string' || !(DIFFICULTIES as readonly string[]).includes(recipe.difficulty)) {
    return null;
  }

  const steps = Array.isArray(recipe.steps)
    ? recipe.steps.filter((step): step is string => typeof step === 'string' && step.trim().length > 0).map((step) => step.trim())
    : [];
  const groups = sanitizeGroups(recipe.ingredientGroups);
  if (steps.length === 0 || groups.length === 0) return null;

  const tips = Array.isArray(recipe.tips)
    ? recipe.tips.filter((tip): tip is string => typeof tip === 'string' && tip.trim().length > 0).map((tip) => tip.trim())
    : [];
  const now = new Date().toISOString();

  return {
    id: recipe.id.trim(),
    name: recipe.name.trim(),
    category: recipe.category.trim(),
    servings: Math.round(recipe.servings),
    totalMinutes: Math.round(recipe.totalMinutes),
    activeMinutes: Math.round(recipe.activeMinutes),
    timeApproximate: recipe.timeApproximate === true ? true : undefined,
    difficulty: recipe.difficulty as Difficulty,
    summary: typeof recipe.summary === 'string' ? recipe.summary.trim() : '',
    ingredientGroups: groups,
    steps,
    tips,
    createdAt: typeof recipe.createdAt === 'string' ? recipe.createdAt : now,
    updatedAt: typeof recipe.updatedAt === 'string' ? recipe.updatedAt : now,
  };
}

export async function loadUserRecipes(): Promise<UserRecipe[]> {
  try {
    const raw = await AsyncStorage.getItem(USER_RECIPES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(sanitizeUserRecipe).filter((recipe): recipe is UserRecipe => recipe !== null);
  } catch {
    return [];
  }
}

export async function saveUserRecipes(recipes: readonly UserRecipe[]): Promise<void> {
  await AsyncStorage.setItem(USER_RECIPES_KEY, JSON.stringify(recipes));
}
