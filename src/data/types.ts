/** 内置菜谱和手机里自建菜谱共用这一套结构。 */

export const DIFFICULTIES = ['简单', '中等', '较难'] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

/** 单个数量，或闭区间。165–170g 写成 [165, 170]。 */
export type Quantity = number | readonly [number, number];

export type Amount = {
  quantity: Quantity;
  unit: string;
};

export type Ingredient = {
  name: string;
  /** 主数量。不写表示没有固定用量（也可以把 unit 设为「适量」）。 */
  amount?: Amount;
  /**
   * 会随份量一起换算的大约折合。
   * 例如小葱 amount 是 2 根，approx 是 20g，界面显示「2 根 / 约 20g」。
   */
  approx?: Amount;
  /** 不参与换算的补充，例如「抹剂子」「约占面粉 55%」。 */
  note?: string;
  optional?: boolean;
  /** 可替换食材。有数量的话会一起换算。 */
  alternative?: {
    name: string;
    amount?: Amount;
  };
};

export type IngredientGroup = {
  /** 例如「面团」「浇头」。 */
  name: string;
  items: Ingredient[];
};

/** 菜谱出处。旧数据可以没有。 */
export type RecipeSource = {
  /** 作者名。详情页显示「来源：作者」。 */
  author: string;
  /** 原视频或原文链接。 */
  url: string;
  /** 可选，来源标题。 */
  title?: string;
};

export type Recipe = {
  /** 稳定 id。内置菜用小写英文和短横线，例如 you-po-mian。 */
  id: string;
  name: string;
  /** 菜单上的分类，例如「面食」。 */
  category: string;
  /** 下面食材数量对应的人份。 */
  servings: number;
  /** 总用时，分钟。含等待、醒发。 */
  totalMinutes: number;
  /** 实际动手时间，分钟。 */
  activeMinutes: number;
  /** 为 true 时，用时和动手时间前面显示「约」。 */
  timeApproximate?: boolean;
  difficulty: Difficulty;
  /** 一段简介。可以留空。 */
  summary: string;
  ingredientGroups: IngredientGroup[];
  /** 从备料到装盘，一步一条。 */
  steps: string[];
  tips: string[];
  /** 可选。内置菜用来标明出处，不写也不影响旧菜谱。 */
  source?: RecipeSource;
};

export type RecipeInput = Omit<Recipe, 'id'>;

export type UserRecipe = Recipe & {
  createdAt: string;
  updatedAt: string;
};

export type RecipeOrigin = 'builtin' | 'user';

export type RecipeWithMeta = Recipe & {
  origin: RecipeOrigin;
  createdAt?: string;
  updatedAt?: string;
};
