import type { Recipe } from '../types';

/** 按拉姆齐餐厅公开炒蛋：冷蛋下锅，上火下火交替，最后加鲜奶油乳酪。 */
export const xiShiYingShiChaoDan: Recipe = {
  id: "xi-shi-ying-shi-chao-dan",
  name: "英式炒蛋",
  category: "西餐",
  servings: 2,
  totalMinutes: 10,
  activeMinutes: 8,
  difficulty: "简单",
  summary: "冷鸡蛋直接进锅加黄油，大火用刮刀不停搅；每 30 秒离火再上火，最后再放盐，并搅进一勺 crème fraîche。",
  ingredientGroups: [
    {
      name: "炒蛋",
      items: [
        {
          name: "鸡蛋",
          amount: {
            quantity: 6,
            unit: "个",
          },
          note: "冷藏取出即用",
        },
        {
          name: "黄油",
          amount: {
            quantity: 15,
            unit: "g",
          },
        },
        {
          name: "鲜奶油乳酪或酸奶油",
          amount: {
            quantity: 5,
            unit: "ml",
          },
          note: "约 1 茶匙 crème fraîche",
        },
        {
          name: "盐",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
        {
          name: "细香葱",
          amount: {
            quantity: 5,
            unit: "g",
          },
          optional: true,
          note: "切末撒面",
        },
      ],
    },
  ],
  steps: [
    "鸡蛋打进深一点的锅或厚底小锅，放入黄油，上大火。",
    "用橡胶刮刀不停刮锅底搅拌，不要先打散再下锅。约 30 秒离火继续搅 10 秒，再上火，如此交替约 3 分钟。",
    "蛋开始成柔软凝块时再放盐和胡椒。离火搅入 crème fraîche，装盘撒香葱，立刻吃。",
  ],
  tips: [
    "盐放太早蛋容易发灰、出水，所以留到最后。",
    "比例大概是 2 个蛋配一小块黄油；人少就按这个缩。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsayrestaurants.com/recipes/scrambled-eggs/",
    title: "Scrambled Eggs",
  },
};
