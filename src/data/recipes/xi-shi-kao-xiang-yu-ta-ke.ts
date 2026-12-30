import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 烤箱蓬松鱼塔可：鱼条腌一下，和饼一起烤，配卷心菜和酸奶酱。 */
export const xiShiKaoXiangYuTaKe: Recipe = {
  id: "xi-shi-kao-xiang-yu-ta-ke",
  name: "烤箱鱼肉塔可",
  category: "西餐",
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "白身鱼切条，抹油和香料腌一会儿。面粉饼刷油，铺鱼进高温烤箱，饼会鼓起来。配柠檬卷心菜丝、酸奶酱、樱桃萝卜和香菜。",
  ingredientGroups: [
    {
      name: "酱",
      items: [
        {
          name: "酸奶油",
          amount: {
            quantity: 60,
            unit: "g",
          },
        },
        {
          name: "蛋黄酱",
          amount: {
            quantity: 55,
            unit: "g",
          },
        },
        {
          name: "奇波雷辣椒粉",
          amount: {
            quantity: 0.5,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
        },
        {
          name: "辣酱",
          amount: {
            quantity: 5,
            unit: "ml",
          },
          optional: true,
        },
        {
          name: "青柠汁",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
      ],
    },
    {
      name: "鱼和菜",
      items: [
        {
          name: "白身鱼",
          amount: {
            quantity: 340,
            unit: "g",
          },
          note: "切成手指粗的条",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 10,
            unit: "ml",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 3,
            unit: "g",
          },
        },
        {
          name: "孜然粉",
          amount: {
            quantity: 0.3,
            unit: "g",
          },
        },
        {
          name: "奇波雷辣椒粉",
          amount: {
            quantity: 0.3,
            unit: "g",
          },
        },
        {
          name: "辣椒粉",
          amount: {
            quantity: 0.5,
            unit: "g",
          },
        },
        {
          name: "卷心菜",
          amount: {
            quantity: 140,
            unit: "g",
          },
          note: "切很细",
        },
        {
          name: "青柠汁",
          amount: {
            quantity: 10,
            unit: "ml",
          },
        },
        {
          name: "干墨西哥牛至",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
      ],
    },
    {
      name: "饼和配",
      items: [
        {
          name: "面粉薄饼",
          amount: {
            quantity: 4,
            unit: "张",
          },
          note: "约 15 厘米",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 10,
            unit: "ml",
          },
        },
        {
          name: "樱桃萝卜",
          amount: {
            quantity: 30,
            unit: "g",
          },
          note: "切薄片",
        },
        {
          name: "墨西哥辣椒",
          amount: {
            quantity: 15,
            unit: "g",
          },
          note: "切薄片",
          optional: true,
        },
        {
          name: "香菜",
          amount: {
            quantity: 8,
            unit: "g",
          },
        },
        {
          name: "青柠",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切角",
        },
      ],
    },
  ],
  steps: [
    "酸奶油、蛋黄酱、奇波雷粉、盐、辣酱和青柠汁搅匀，冷藏。",
    "鱼条拌橄榄油、盐、孜然、奇波雷粉和辣椒粉，冷藏 15 分钟。烤箱预热到 260°C。",
    "卷心菜拌盐、青柠汁和牛至。",
    "烤盘铺纸。两张饼两面刷油，每张只在一半铺约 85 克鱼，方便烤完对折。",
    "烤 7–8 分钟，鱼能拨开、饼鼓起上色即可。对折，铺卷心菜、辣椒、萝卜，浇酱，撒香菜，配青柠角。再烤剩下两张。",
  ],
  tips: [
    "鱼条粗细要接近，才能和饼同时熟。",
    "这更像把馅料烤在饼上再折起来，家里烤箱也好做。",
    "酱提前调好，出炉就能装。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=6Rov7_v3sRI",
    title: "Baked Puffy Fish Tacos",
  },
};
