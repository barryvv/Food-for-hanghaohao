import type { Recipe } from '../types';

/** 按拉姆齐蘑菇韭葱龙蒿意面：高汤收浓再加奶油。 */
export const xiShiNaiYouMoGuYiMian: Recipe = {
  id: "xi-shi-nai-you-mo-gu-yi-mian",
  name: "奶油蘑菇意面",
  category: "西餐",
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "蘑菇先上色，再下韭葱和蒜，倒鸡汤收一半，加奶油；面条略生一点捞进酱里吸味，关火撒龙蒿。",
  ingredientGroups: [
    {
      name: "酱",
      items: [
        {
          name: "板栗菇或香菇",
          amount: {
            quantity: 200,
            unit: "g",
          },
          note: "切片",
        },
        {
          name: "韭葱",
          amount: {
            quantity: 1,
            unit: "根",
          },
          note: "洗净，切丝",
        },
        {
          name: "蒜",
          amount: {
            quantity: 1,
            unit: "瓣",
          },
          note: "切末",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 20,
            unit: "ml",
          },
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 250,
            unit: "ml",
          },
        },
        {
          name: "淡奶油",
          amount: {
            quantity: 100,
            unit: "ml",
          },
        },
        {
          name: "新鲜龙蒿",
          amount: {
            quantity: 10,
            unit: "g",
          },
          note: "粗切，关火再放",
          alternative: {
            name: "欧芹",
            amount: {
              quantity: 10,
              unit: "g",
            },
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
          name: "黑胡椒",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "面",
      items: [
        {
          name: "宽意面或千层面片",
          amount: {
            quantity: 160,
            unit: "g",
          },
          note: "家里有什么面用什么",
        },
        {
          name: "盐",
          amount: {
            quantity: 8,
            unit: "g",
          },
          note: "煮面水",
        },
      ],
    },
  ],
  steps: [
    "先烧开煮面水。热锅橄榄油，蘑菇撒盐下锅，煎到出水、边缘金黄。",
    "加蒜末和韭葱，中火炒到软、锅底水分收干。倒入鸡汤，大火煮约 5 分钟收到一半。",
    "同时下面，比包装时间略早 1 分钟捞出。酱里倒入奶油，小火再煮 2–3 分钟。",
    "面条进酱里翻匀关火，撒龙蒿静置半分钟。可配蒜油烤面包。",
  ],
  tips: [
    "鸡汤先收浓再加奶油，酱才挂得住面，不会稀稀拉拉。",
    "龙蒿怕煮久，一定要关火再放。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.youtube.com/watch?v=Yj7UfZR_yqA",
    title: "Mushroom, Leek and Tarragon Pasta",
  },
};
