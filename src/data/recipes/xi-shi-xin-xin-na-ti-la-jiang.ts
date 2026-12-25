import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 辛辛那提辣酱：细牛肉末冷水下锅，配意面、洋葱和切达。 */
export const xiShiXinXinNaTiLaJiang: Recipe = {
  id: "xi-shi-xin-xin-na-ti-la-jiang",
  name: "辛辛那提辣酱面",
  category: "西餐",
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: "简单",
  summary: "细牛肉末和番茄膏、洋葱、蒜、多种香料一起下冷水锅，边煮边压碎。小火炖到稠，浇在煮软的意面上，撒洋葱丁和切达。",
  ingredientGroups: [
    {
      name: "辣酱",
      items: [
        {
          name: "瘦牛肉馅",
          amount: {
            quantity: 907,
            unit: "g",
          },
          note: "越细越好",
        },
        {
          name: "番茄膏",
          amount: {
            quantity: 170,
            unit: "g",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 6,
            unit: "瓣",
          },
          note: "切末",
        },
        {
          name: "黄洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切丁",
        },
        {
          name: "辣椒粉",
          amount: {
            quantity: 30,
            unit: "g",
          },
        },
        {
          name: "孜然粉",
          amount: {
            quantity: 3,
            unit: "g",
          },
        },
        {
          name: "肉桂粉",
          amount: {
            quantity: 1.5,
            unit: "g",
          },
        },
        {
          name: "卡宴辣椒粉",
          amount: {
            quantity: 0.5,
            unit: "g",
          },
        },
        {
          name: "多香果粉",
          amount: {
            quantity: 0.3,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "丁香粉",
          amount: {
            quantity: 0.3,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
        {
          name: "香叶",
          amount: {
            quantity: 1,
            unit: "片",
          },
        },
        {
          name: "白糖",
          amount: {
            quantity: 8,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 12,
            unit: "g",
          },
        },
        {
          name: "苹果醋",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "伍斯特酱",
          amount: {
            quantity: 5,
            unit: "ml",
          },
        },
        {
          name: "冷水",
          amount: {
            quantity: 1440,
            unit: "ml",
          },
        },
      ],
    },
    {
      name: "装盘",
      items: [
        {
          name: "意大利面",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
        {
          name: "洋葱",
          amount: {
            quantity: 15,
            unit: "g",
          },
          note: "切丁",
          optional: true,
        },
        {
          name: "切达芝士碎",
          amount: {
            quantity: 200,
            unit: "g",
          },
          note: "按口味可再多",
        },
      ],
    },
  ],
  steps: [
    "大锅放入牛肉、番茄膏、蒜、洋葱、所有香料、香叶、糖、盐、醋、伍斯特酱和冷水。用土豆压泥器把肉压散。",
    "中大火煮开，不停搅散肉粒。转中小火炖 1–1.5 小时，偶尔搅拌，直到味道融合、浓稠合适。",
    "同时煮意面到偏软，沥干。",
    "挑出香叶。碗里先盛面，浇辣酱，撒洋葱丁和切达。用叉子把面和酱一起切开吃。",
  ],
  tips: [
    "肉要一开始就压细，炖完才会是细酱，不是肉块。",
    "这不是得州那种块状辣椒，而是浇在意面上的细肉酱。",
    "香料可以按口味加减，但肉桂是这路味道的一部分。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=YgYjMFH80ps",
    title: "Cincinnati-Style Chili",
  },
};
