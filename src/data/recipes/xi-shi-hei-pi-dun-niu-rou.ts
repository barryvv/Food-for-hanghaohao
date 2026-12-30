import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 黑啤炖牛肉：培根油煎肩肉，黑啤化开锅底，小火炖软。 */
export const xiShiHeiPiDunNiuRou: Recipe = {
  id: "xi-shi-hei-pi-dun-niu-rou",
  name: "黑啤炖牛肉",
  category: "西餐",
  servings: 6,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: "中等",
  summary: "先煸培根，用培根油把牛肩肉煎上色。洋葱蒜炒软后倒黑啤刮锅，再加番茄膏、胡萝卜芹菜和鸡汤，盖上小火炖到肉能用叉子撕开。",
  ingredientGroups: [
    {
      name: "肉",
      items: [
        {
          name: "培根",
          amount: {
            quantity: 4,
            unit: "片",
          },
          note: "切小段",
        },
        {
          name: "牛肩肉",
          amount: {
            quantity: 1134,
            unit: "g",
          },
          note: "切约 5 厘米块",
        },
        {
          name: "盐",
          amount: {
            quantity: 8,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 3,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "炖菜",
      items: [
        {
          name: "洋葱",
          amount: {
            quantity: 2,
            unit: "个",
          },
          note: "粗切",
        },
        {
          name: "蒜",
          amount: {
            quantity: 4,
            unit: "瓣",
          },
          note: "切末",
        },
        {
          name: "黑啤",
          amount: {
            quantity: 440,
            unit: "ml",
          },
          note: "健力士一类深色啤酒",
        },
        {
          name: "番茄膏",
          amount: {
            quantity: 60,
            unit: "g",
          },
        },
        {
          name: "胡萝卜",
          amount: {
            quantity: 3,
            unit: "根",
          },
          note: "切 2.5 厘米段",
        },
        {
          name: "芹菜",
          amount: {
            quantity: 2,
            unit: "根",
          },
          note: "切段",
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 4,
            unit: "枝",
          },
        },
        {
          name: "白糖",
          amount: {
            quantity: 4,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 600,
            unit: "ml",
          },
          note: "没过食材即可，不够再补",
        },
      ],
    },
  ],
  steps: [
    "厚平底锅中大火煸培根到焦香，连油一起倒进炖锅。",
    "牛肉撒盐和黑胡椒。锅转大火，用留下的培根油分批把肉两面煎上色，盛进炖锅。",
    "转中火，用锅里余油炒洋葱 5–8 分钟，加蒜再炒 1 分钟。倒入黑啤，刮起锅底焦香，煮 2–3 分钟后倒进炖锅。",
    "加入番茄膏、胡萝卜、芹菜、百里香、糖和足够没过食材的鸡汤。微沸后盖盖，小火炖约 2 小时。",
    "偶尔搅拌，撇去浮沫。揭盖转中大火收 15–20 分钟让汁变稠。挑出百里香，尝味。配土豆泥。",
  ],
  tips: [
    "鸡汤味道比较中性，牛肉香会更清楚。",
    "啤酒刚下锅时味道冲，炖完才会甜润。",
    "按原做法要配土豆泥，不要只盛一碗清汤。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=T9ZXL2uILF8",
    title: "Beef & Guinness Stew",
  },
};
