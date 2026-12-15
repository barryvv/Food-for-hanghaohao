import type { Recipe } from '../types';

/** 按拉姆齐香料烤羊排：蒜姜香料糊腌，热锅三面煎。 */
export const xiShiXiangCaoYangPai: Recipe = {
  id: "xi-shi-xiang-cao-yang-pai",
  name: "香草烤羊排",
  category: "西餐",
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: "中等",
  summary: "香菜籽、孜然、姜黄、蒜姜打成糊抹在羊排上，热锅连脂肪边一起煎上色，配薄荷酸奶更清爽。",
  ingredientGroups: [
    {
      name: "羊排",
      items: [
        {
          name: "羊排",
          amount: {
            quantity: 500,
            unit: "g",
          },
          note: "约 6–8 片",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 20,
            unit: "ml",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 4,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "香料糊",
      items: [
        {
          name: "香菜籽",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "孜然",
          amount: {
            quantity: 3,
            unit: "g",
          },
        },
        {
          name: "姜黄粉",
          amount: {
            quantity: 3,
            unit: "g",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
        },
        {
          name: "生姜",
          amount: {
            quantity: 15,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "配",
      items: [
        {
          name: "原味酸奶",
          amount: {
            quantity: 80,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "新鲜薄荷",
          amount: {
            quantity: 8,
            unit: "g",
          },
          optional: true,
          note: "切碎拌进酸奶",
        },
        {
          name: "柠檬",
          amount: {
            quantity: 0.5,
            unit: "个",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "香菜籽、孜然研碎，和姜黄、蒜泥、姜泥、少许橄榄油、盐揉成糊，均匀抹在羊排上，至少腌 10 分钟。",
    "锅烧热，羊排下锅，每面约 3–4 分钟，脂肪边也立起来煎一下。中等偏生大约一共 7–8 分钟。",
    "出锅歇 3 分钟。酸奶拌薄荷，挤一点柠檬，配着吃。",
  ],
  tips: [
    "香料糊越早抹越入味；赶时间抹完就能下锅。",
    "不要来回翻太勤，烙印清楚再翻。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.youtube.com/watch?v=T_oE5e7-Pow",
    title: "Aromatic Grilled Lamb Chops（5 Delicious Lamb Recipes）",
  },
};
