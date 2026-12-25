import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 一步鸡汤面：生鸡肉、蔬菜、面和纸盒鸡汤一锅炖。 */
export const xiShiYiBuJiTangMian: Recipe = {
  id: "xi-shi-yi-bu-ji-tang-mian",
  name: "一步鸡汤面",
  category: "西餐",
  servings: 4,
  totalMinutes: 45,
  activeMinutes: 15,
  difficulty: "简单",
  summary: "冷锅里放入鸡块、螺旋面、切细的洋葱胡萝卜芹菜、一点番茄酱和百里香，倒鸡汤，小火炖到菜软面烂。出锅撒欧芹。",
  ingredientGroups: [
    {
      name: "汤",
      items: [
        {
          name: "鸡胸或鸡腿肉",
          amount: {
            quantity: 454,
            unit: "g",
          },
          note: "切块，生的熟的都可以",
        },
        {
          name: "螺旋意面",
          amount: {
            quantity: 50,
            unit: "g",
          },
          note: "形状要大一点，太细会煮碎",
        },
        {
          name: "洋葱",
          amount: {
            quantity: 50,
            unit: "g",
          },
          note: "切很细",
        },
        {
          name: "胡萝卜",
          amount: {
            quantity: 1,
            unit: "根",
          },
          note: "切薄片",
        },
        {
          name: "芹菜",
          amount: {
            quantity: 1,
            unit: "根",
          },
          note: "切薄片",
        },
        {
          name: "盐",
          amount: {
            quantity: 4,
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
          name: "卡宴辣椒粉",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
        {
          name: "番茄酱",
          amount: {
            quantity: 10,
            unit: "g",
          },
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 1,
            unit: "枝",
          },
          optional: true,
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 960,
            unit: "ml",
          },
        },
        {
          name: "意大利欧芹",
          amount: {
            quantity: 8,
            unit: "g",
          },
          note: "切碎",
        },
      ],
    },
  ],
  steps: [
    "冷锅里放入鸡块、干面、洋葱、胡萝卜、芹菜、盐、胡椒、卡宴、番茄酱和百里香，倒入鸡汤。",
    "中火煮到微沸，转中小火。偶尔搅拌，炖约 35 分钟，直到蔬菜软、面完全熟透。",
    "面不要追求有咬劲，这道汤要软一点。尝咸淡，撒欧芹。",
  ],
  tips: [
    "蔬菜要切薄，因为这锅不先炒香。",
    "鸡汤用味道干净的，不要太咸。",
    "这是省事做法，不是最清亮的高汤面，但生病时够用。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=q4wmoIx7NLc",
    title: "One-Step Chicken Soup",
  },
};
