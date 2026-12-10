import type { Quantity, RecipeWithMeta } from '@/data/types';
import { displayAmount, roundQuantity, scaleQuantity, sumQuantities } from '@/lib/amount';
import type { MealOrder } from '@/lib/household-types';

export type ShoppingLine = {
  key: string;
  name: string;
  unit: string;
  label: string;
  optional: boolean;
};

export type ShoppingList = {
  lines: ShoppingLine[];
  missingRecipes: string[];
};

type Bucket = {
  key: string;
  name: string;
  unit: string;
  quantities: Quantity[];
  unmeasured: boolean;
  optional: boolean;
};

export function shoppingItemKey(name: string, unit: string): string {
  return `${name.trim()}|${unit.trim()}`;
}

export function buildShoppingList(
  orders: readonly MealOrder[],
  recipes: readonly RecipeWithMeta[],
  options: { start: string; end: string; includeMade: boolean },
): ShoppingList {
  const start = options.start <= options.end ? options.start : options.end;
  const end = options.start <= options.end ? options.end : options.start;
  const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const buckets = new Map<string, Bucket>();
  const missing: string[] = [];

  for (const order of orders) {
    if (order.deletedAt) continue;
    if (order.date < start || order.date > end) continue;
    if (!options.includeMade && order.status === 'made') continue;
    const recipe = byId.get(order.recipeId);
    if (!recipe) {
      missing.push(order.recipeName);
      continue;
    }
    const factor = recipe.servings > 0 ? order.servings / recipe.servings : 1;
    for (const group of recipe.ingredientGroups) {
      for (const item of group.items) {
        const unit = item.amount?.unit ?? (item.approx ? item.approx.unit : '适量');
        const key = shoppingItemKey(item.name, unit);
        const bucket = buckets.get(key) ?? {
          key,
          name: item.name,
          unit,
          quantities: [],
          unmeasured: false,
          optional: true,
        };
        if (!item.optional) bucket.optional = false;
        const source = item.amount ?? item.approx;
        if (!source || source.unit === '适量') bucket.unmeasured = true;
        else bucket.quantities.push(scaleQuantity(source.quantity, factor));
        buckets.set(key, bucket);
      }
    }
  }

  const lines = [...buckets.values()]
    .map((bucket) => {
      let label = '适量';
      if (bucket.quantities.length > 0) {
        const summed = sumQuantities(bucket.quantities);
        const rounded = roundQuantity(summed, bucket.unit === '适量' ? 'g' : bucket.unit);
        label = displayAmount({ quantity: rounded, unit: bucket.unit }, 1) || '适量';
      }
      return {
        key: bucket.key,
        name: bucket.name,
        unit: bucket.unit,
        label,
        optional: bucket.optional,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN'));

  return { lines, missingRecipes: [...new Set(missing)] };
}
