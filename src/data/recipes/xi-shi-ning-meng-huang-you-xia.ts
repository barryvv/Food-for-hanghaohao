import type { Recipe } from '../types';

/** 按 Ramsay in 10 虾意面 scampi：白酒高汤柠檬，黄油收汁。 */
export const xiShiNingMengHuangYouXia: Recipe = {
  id: "xi-shi-ning-meng-huang-you-xia",
  name: "柠檬黄油虾意面",
  category: "西餐",
  servings: 1,
  totalMinutes: 15,
  activeMinutes: 15,
  difficulty: "简单",
  summary: "十分钟家常 scampi：葱蒜白酒收干，加海鲜汤、柠檬、刺山柑和小番茄，虾快速焯熟，黄油乳化后拌细面。",
  ingredientGroups: [
    {
      name: "面与虾",
      items: [
        {
          name: "天使细面或意大利细面",
          amount: {
            quantity: 115,
            unit: "g",
          },
        },
        {
          name: "大虾",
          amount: {
            quantity: 10,
            unit: "只",
          },
          note: "去壳去线，约 8–12 只",
        },
        {
          name: "盐",
          amount: {
            quantity: 6,
            unit: "g",
          },
          note: "煮面水要够咸",
        },
      ],
    },
    {
      name: "酱",
      items: [
        {
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
        {
          name: "青葱或红葱头",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切细丁",
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
          note: "磨泥或切末",
        },
        {
          name: "干辣椒片",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
        {
          name: "白葡萄酒",
          amount: {
            quantity: 100,
            unit: "ml",
          },
        },
        {
          name: "海鲜汤或清水",
          amount: {
            quantity: 100,
            unit: "ml",
          },
        },
        {
          name: "刺山柑",
          amount: {
            quantity: 20,
            unit: "g",
          },
        },
        {
          name: "小番茄",
          amount: {
            quantity: 60,
            unit: "g",
          },
          note: "对半",
        },
        {
          name: "柠檬",
          amount: {
            quantity: 2,
            unit: "个",
          },
          note: "皮和汁",
        },
        {
          name: "黄油",
          amount: {
            quantity: 55,
            unit: "g",
          },
          note: "切小块",
        },
        {
          name: "新鲜罗勒",
          amount: {
            quantity: 6,
            unit: "片",
          },
          optional: true,
        },
        {
          name: "帕玛森",
          amount: {
            quantity: 15,
            unit: "g",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "盐水烧开下面。另起锅中火橄榄油，炒香葱丁和蒜，倒白酒收到几乎干。",
    "加海鲜汤、辣椒片、刺山柑、小番茄、柠檬皮和柠檬汁，小火煮开。",
    "虾撒盐胡椒，在汤里每面约 1 分钟至变色。下黄油块搅到酱面发亮。",
    "细面沥干进锅拌匀，撕罗勒，装盘擦帕玛森。",
  ],
  tips: [
    "虾很怕老，变色就捞理念里，最后再和面一起翻一下即可。",
    "人多就按份翻倍，锅要够大才翻得开。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsay.com/gr/recipes/ramsay-in-10-shrimp-scampi-with-capellini-pasta/",
    title: "Shrimp Scampi with Capellini Pasta（Ramsay in 10）",
  },
};
