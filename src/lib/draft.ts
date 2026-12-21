import type { Amount, Difficulty, Ingredient, IngredientGroup, Recipe, RecipeInput } from '@/data/types';
import { DIFFICULTIES } from '@/data/types';

import { formatQuantity, parseQuantityInput } from './amount';

export type IngredientDraft = {
  key: string;
  name: string;
  quantity: string;
  unit: string;
  approxQuantity: string;
  approxUnit: string;
  note: string;
  optional: boolean;
  altName: string;
  altQuantity: string;
  altUnit: string;
};

export type GroupDraft = {
  key: string;
  name: string;
  items: IngredientDraft[];
};

export type TextDraft = {
  key: string;
  text: string;
};

export type Draft = {
  name: string;
  category: string;
  servings: string;
  totalHours: string;
  totalMinutePart: string;
  activeMinutes: string;
  timeApproximate: boolean;
  difficulty: Difficulty;
  summary: string;
  groups: GroupDraft[];
  steps: TextDraft[];
  tips: TextDraft[];
};

export type DraftResult = { ok: true; recipe: RecipeInput } | { ok: false; error: string };

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function emptyIngredient(): IngredientDraft {
  return {
    key: uid('i'),
    name: '',
    quantity: '',
    unit: '',
    approxQuantity: '',
    approxUnit: '',
    note: '',
    optional: false,
    altName: '',
    altQuantity: '',
    altUnit: '',
  };
}

export function emptyGroup(): GroupDraft {
  return { key: uid('g'), name: '', items: [emptyIngredient()] };
}

export function emptyDraft(): Draft {
  return {
    name: '',
    category: '家常菜',
    servings: '2',
    totalHours: '0',
    totalMinutePart: '30',
    activeMinutes: '30',
    timeApproximate: false,
    difficulty: '简单',
    summary: '',
    groups: [{ ...emptyGroup(), name: '食材' }],
    steps: [{ key: uid('s'), text: '' }],
    tips: [{ key: uid('t'), text: '' }],
  };
}

function amountToFields(amount: Amount | undefined): { quantity: string; unit: string } {
  if (!amount) return { quantity: '', unit: '' };
  if (amount.unit === '适量') return { quantity: '', unit: '适量' };
  return { quantity: formatQuantity(amount.quantity), unit: amount.unit };
}

function ingredientToDraft(item: Ingredient): IngredientDraft {
  const primary = amountToFields(item.amount);
  const approx = amountToFields(item.approx);
  const alt = amountToFields(item.alternative?.amount);
  return {
    key: uid('i'),
    name: item.name,
    quantity: primary.quantity,
    unit: primary.unit,
    approxQuantity: approx.quantity,
    approxUnit: approx.unit,
    note: item.note ?? '',
    optional: Boolean(item.optional),
    altName: item.alternative?.name ?? '',
    altQuantity: alt.quantity,
    altUnit: alt.unit,
  };
}

export function recipeToDraft(recipe: Recipe): Draft {
  return {
    name: recipe.name,
    category: recipe.category,
    servings: String(recipe.servings),
    totalHours: String(Math.floor(recipe.totalMinutes / 60)),
    totalMinutePart: String(recipe.totalMinutes % 60),
    activeMinutes: String(recipe.activeMinutes),
    timeApproximate: Boolean(recipe.timeApproximate),
    difficulty: recipe.difficulty,
    summary: recipe.summary,
    groups: recipe.ingredientGroups.map((group) => ({
      key: uid('g'),
      name: group.name,
      items: group.items.map(ingredientToDraft),
    })),
    steps: recipe.steps.map((text) => ({ key: uid('s'), text })),
    tips:
      recipe.tips.length > 0
        ? recipe.tips.map((text) => ({ key: uid('t'), text }))
        : [{ key: uid('t'), text: '' }],
  };
}

function readAmount(
  quantity: string,
  unit: string,
  label: string,
): { ok: true; amount?: Amount } | { ok: false; error: string } {
  const q = quantity.trim();
  const u = unit.trim();
  if (!q && !u) return { ok: true };
  if (u === '适量' && !q) return { ok: true, amount: { quantity: 1, unit: '适量' } };
  if (!q) return { ok: false, error: `${label}还缺数量` };
  if (!u) return { ok: false, error: `${label}还缺单位，例如 g 或 ml` };
  const parsed = parseQuantityInput(q);
  if (!parsed) return { ok: false, error: `${label}的数量请写成 300 或 165-170` };
  return { ok: true, amount: { quantity: parsed, unit: u } };
}

function isWhole(value: string): boolean {
  return /^\d+$/.test(value);
}

function itemTouched(item: IngredientDraft): boolean {
  return Boolean(
    item.name.trim() ||
      item.quantity.trim() ||
      item.unit.trim() ||
      item.approxQuantity.trim() ||
      item.approxUnit.trim() ||
      item.note.trim() ||
      item.optional ||
      item.altName.trim() ||
      item.altQuantity.trim() ||
      item.altUnit.trim(),
  );
}

export function draftToRecipe(draft: Draft): DraftResult {
  const name = draft.name.trim();
  if (!name) return { ok: false, error: '请填写菜名' };

  const category = draft.category.trim();
  if (!category) return { ok: false, error: '请填写类别，例如面食' };

  const servingsText = draft.servings.trim();
  if (!isWhole(servingsText)) return { ok: false, error: '份量请填整数' };
  const servings = Number(servingsText);
  if (servings <= 0 || servings > 99) return { ok: false, error: '份量请填 1 到 99' };

  const hoursText = draft.totalHours.trim() || '0';
  const minuteText = draft.totalMinutePart.trim() || '0';
  if (!isWhole(hoursText) || !isWhole(minuteText)) return { ok: false, error: '用时请填整数' };
  const hours = Number(hoursText);
  const minutePart = Number(minuteText);
  if (hours > 72) return { ok: false, error: '用时的小时数太大了' };
  if (minutePart > 59) return { ok: false, error: '用时的分钟请填 0 到 59' };
  const totalMinutes = hours * 60 + minutePart;
  if (totalMinutes <= 0) return { ok: false, error: '请填写用时' };

  const activeText = draft.activeMinutes.trim();
  if (!isWhole(activeText)) return { ok: false, error: '动手时间请填整数分钟' };
  const activeMinutes = Number(activeText);
  if (activeMinutes > totalMinutes) return { ok: false, error: '动手时间不该比总用时更长' };

  if (!DIFFICULTIES.includes(draft.difficulty)) return { ok: false, error: '请选择难度' };

  const groups: IngredientGroup[] = [];
  for (const group of draft.groups) {
    const items: Ingredient[] = [];
    for (const item of group.items) {
      if (!itemTouched(item)) continue;
      const itemName = item.name.trim();
      if (!itemName) return { ok: false, error: '有一味食材还没写名字' };

      const primary = readAmount(item.quantity, item.unit, itemName);
      if (!primary.ok) return primary;
      const approx = readAmount(item.approxQuantity, item.approxUnit, `${itemName}的折合`);
      if (!approx.ok) return approx;

      const altName = item.altName.trim();
      const altTouched = Boolean(altName || item.altQuantity.trim() || item.altUnit.trim());
      let alternative: Ingredient['alternative'];
      if (altTouched) {
        if (!altName) return { ok: false, error: `${itemName}的替换食材还缺名字` };
        const altAmount = readAmount(item.altQuantity, item.altUnit, altName);
        if (!altAmount.ok) return altAmount;
        alternative = { name: altName, amount: altAmount.amount };
      }

      items.push({
        name: itemName,
        amount: primary.amount,
        approx: approx.amount,
        note: item.note.trim() || undefined,
        optional: item.optional || undefined,
        alternative,
      });
    }
    if (items.length === 0) continue;
    groups.push({ name: group.name.trim() || '食材', items });
  }

  if (groups.length === 0) return { ok: false, error: '请至少写一种食材' };

  const steps = draft.steps.map((step) => step.text.trim()).filter(Boolean);
  if (steps.length === 0) return { ok: false, error: '请至少写一步做法' };

  const tips = draft.tips.map((tip) => tip.text.trim()).filter(Boolean);

  return {
    ok: true,
    recipe: {
      name,
      category,
      servings,
      totalMinutes,
      activeMinutes,
      timeApproximate: draft.timeApproximate || undefined,
      difficulty: draft.difficulty,
      summary: draft.summary.trim(),
      ingredientGroups: groups,
      steps,
      tips,
    },
  };
}
