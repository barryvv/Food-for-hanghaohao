import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 夏威夷风炖牛肉：肩肉煎香，番茄和酱油慢炖，配米饭。 */
export const xiShiXiaWeiYiDunNiuRou: Recipe = {
  id: "xi-shi-xia-wei-yi-dun-niu-rou",
  name: "夏威夷风炖牛肉",
  category: "西餐",
  servings: 6,
  totalMinutes: 225,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: "中等",
  summary: "牛肩肉切块裹面粉煎上色，洋葱和番茄膏炒香，加番茄酱、牛肉汤、酱油和伍斯特酱慢炖。后半段下胡萝卜、芹菜和土豆，配米饭吃。",
  ingredientGroups: [
    {
      name: "牛肉",
      items: [
        {
          name: "牛肩肉",
          amount: {
            quantity: 1134,
            unit: "g",
          },
          note: "切约 4 厘米块，自己切比买现成炖肉块好",
        },
        {
          name: "盐",
          amount: {
            quantity: 10,
            unit: "g",
          },
        },
        {
          name: "中筋面粉",
          amount: {
            quantity: 30,
            unit: "g",
          },
          note: "一半裹肉，一半后面勾芡",
        },
        {
          name: "橄榄油或植物油",
          amount: {
            quantity: 45,
            unit: "ml",
          },
        },
      ],
    },
    {
      name: "炖汁",
      items: [
        {
          name: "黄洋葱",
          amount: {
            quantity: 2,
            unit: "个",
          },
          note: "切大块",
        },
        {
          name: "番茄膏",
          amount: {
            quantity: 45,
            unit: "g",
          },
        },
        {
          name: "番茄酱或碎番茄",
          amount: {
            quantity: 240,
            unit: "ml",
          },
        },
        {
          name: "牛肉汤",
          amount: {
            quantity: 960,
            unit: "ml",
          },
        },
        {
          name: "伍斯特酱",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "酱油",
          amount: {
            quantity: 120,
            unit: "ml",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
        {
          name: "卡宴辣椒粉",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
      ],
    },
    {
      name: "蔬菜",
      items: [
        {
          name: "胡萝卜",
          amount: {
            quantity: 4,
            unit: "根",
          },
          note: "切 2.5 厘米段",
        },
        {
          name: "芹菜",
          amount: {
            quantity: 3,
            unit: "根",
          },
          note: "切片",
        },
        {
          name: "黄皮土豆",
          amount: {
            quantity: 3,
            unit: "个",
          },
          note: "去皮切大块",
        },
      ],
    },
  ],
  steps: [
    "牛肉撒盐和一半面粉拌匀。厚底锅大火倒油，分两三次把肉至少两面煎上深色，盛出。",
    "转中大火炒洋葱到微透明，下番茄膏炒 3–4 分钟到边缘微焦。撒入剩下的面粉炒约 2 分钟。",
    "倒入番茄酱和牛肉汤，加伍斯特酱和酱油，煮开。放回牛肉和渗出的汁，盖紧小火炖 1 小时。",
    "开盖加入黑胡椒、卡宴、胡萝卜、芹菜和土豆，再盖上小火炖 1 小时。",
    "揭盖继续小火收汁约 1 小时，直到肉很软、酱变稠。尝味后配米饭。",
  ],
  tips: [
    "肉要有花纹，炖久了才不柴。",
    "酱油已经很咸，最后再决定要不要补盐。",
    "这锅适合一次多做，第二天味道更匀。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=gtCM3PsZ74c",
    title: "Hawaiian-Style Beef Stew",
  },
};
