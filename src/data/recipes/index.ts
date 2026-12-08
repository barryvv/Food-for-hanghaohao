import type { Recipe } from '../types';
import { youPoMian } from './you-po-mian';

/**
 * 内置菜谱登记在这里。
 * 新菜：新增一个文件，再把导出来的对象放进这个数组。
 */
export const builtinRecipes: readonly Recipe[] = [youPoMian];

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertBuiltin(recipes: readonly Recipe[]) {
  const seen = new Set<string>();
  for (const recipe of recipes) {
    if (seen.has(recipe.id)) {
      throw new Error(`重复的菜谱 id：${recipe.id}`);
    }
    seen.add(recipe.id);
    if (!idPattern.test(recipe.id)) {
      throw new Error(`菜谱 id 请用小写英文和短横线：${recipe.id}`);
    }
    if (!recipe.name.trim()) {
      throw new Error(`菜谱 ${recipe.id} 缺少菜名`);
    }
    if (recipe.servings <= 0) {
      throw new Error(`${recipe.name} 的份量必须大于 0`);
    }
    if (recipe.totalMinutes <= 0 || recipe.activeMinutes < 0) {
      throw new Error(`${recipe.name} 的时间不对`);
    }
    if (recipe.activeMinutes > recipe.totalMinutes) {
      throw new Error(`${recipe.name} 的动手时间比总用时还长`);
    }
    if (recipe.ingredientGroups.length === 0) {
      throw new Error(`${recipe.name} 至少需要一组食材`);
    }
    if (recipe.steps.length === 0) {
      throw new Error(`${recipe.name} 至少需要一步做法`);
    }
  }
}

assertBuiltin(builtinRecipes);

export type { Recipe } from '../types';
