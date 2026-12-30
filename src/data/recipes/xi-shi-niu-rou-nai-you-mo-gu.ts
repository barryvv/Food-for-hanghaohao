import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 牛肉奶油蘑菇：肩肉切条，蘑菇洋葱做汁，酸奶油收尾，配宽面。 */
export const xiShiNiuRouNaiYouMoGu: Recipe = {
  id: "xi-shi-niu-rou-nai-you-mo-gu",
  name: "牛肉奶油蘑菇",
  category: "西餐",
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: "中等",
  summary: "牛肩肉切条大火煎香。蘑菇洋葱炒软后加蒜、面粉、白酒和牛肉汤，把肉放回去小火炖软，最后拌酸奶油和细香葱。配黄油宽面。",
  ingredientGroups: [
    {
      name: "牛肉和蔬菜",
      items: [
        {
          name: "牛肩肉",
          amount: {
            quantity: 907,
            unit: "g",
          },
          note: "切约 1 厘米厚条",
        },
        {
          name: "盐",
          amount: {
            quantity: 6,
            unit: "g",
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
          name: "植物油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
        {
          name: "蘑菇",
          amount: {
            quantity: 227,
            unit: "g",
          },
          note: "切片",
        },
        {
          name: "洋葱",
          amount: {
            quantity: 0.5,
            unit: "个",
          },
          note: "切片或丁",
        },
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 2,
            unit: "瓣",
          },
          note: "切末",
        },
      ],
    },
    {
      name: "酱",
      items: [
        {
          name: "中筋面粉",
          amount: {
            quantity: 12,
            unit: "g",
          },
        },
        {
          name: "白葡萄酒",
          amount: {
            quantity: 120,
            unit: "ml",
          },
        },
        {
          name: "牛肉汤",
          amount: {
            quantity: 480,
            unit: "ml",
          },
        },
        {
          name: "酸奶油",
          amount: {
            quantity: 180,
            unit: "g",
          },
          note: "也可用法式酸奶油",
        },
        {
          name: "细香葱",
          amount: {
            quantity: 5,
            unit: "g",
          },
          note: "切段",
        },
      ],
    },
    {
      name: "配",
      items: [
        {
          name: "宽蛋面",
          amount: {
            quantity: 340,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "黄油",
          amount: {
            quantity: 20,
            unit: "g",
          },
          note: "拌面",
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "牛肉撒盐和黑胡椒。大锅倒油烧到快冒烟，下肉不断翻炒 6–7 分钟，水分收干并上色，盛出。",
    "锅里下蘑菇、洋葱和黄油，中火炒到微微上色。加蒜炒 30 秒，撒面粉炒 1–2 分钟。",
    "倒白酒和一半牛肉汤，刮起锅底，煮 3–4 分钟到酱变稠。",
    "放回牛肉和剩下的汤，盖上小火炖约 1 小时，肉要软。每隔一会儿搅一次。",
    "离火拌入酸奶油和细香葱，尝咸淡。配黄油宽面。",
  ],
  tips: [
    "餐厅版常用菲力快煎，家里用肩肉更实惠，但必须炖够时间。",
    "酸奶油不要一开始就下，会在长时间炖煮里分开。",
    "酱只要能裹住肉和面就够，不必做成一大锅汤。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=2J482y8WVdo",
    title: "Beef Stroganoff Recipe",
  },
};
