import type { Recipe } from '../types';

/** 按 Union Street Café / 拉姆齐餐厅 Spaghetti Crudaiola：番茄不炒，生拌出汁。 */
export const xiShiFanQieYiMian: Recipe = {
  id: "xi-shi-fan-qie-yi-mian",
  name: "番茄罗勒意面",
  category: "西餐",
  servings: 4,
  totalMinutes: 25,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "餐厅版生番茄意面：焯面的同时，用手捏破小番茄，和蒜、橄榄、刺山柑、罗勒、橄榄油拌成酱，烫面沥干直接拌。",
  ingredientGroups: [
    {
      name: "面",
      items: [
        {
          name: "意大利面",
          amount: {
            quantity: 500,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 12,
            unit: "g",
          },
          note: "煮面水",
        },
      ],
    },
    {
      name: "生番茄酱",
      items: [
        {
          name: "圣女果或小番茄",
          amount: {
            quantity: 250,
            unit: "g",
          },
          note: "对半或捏破",
        },
        {
          name: "大番茄或牛心番茄",
          amount: {
            quantity: 200,
            unit: "g",
          },
          note: "切丁",
        },
        {
          name: "特级初榨橄榄油",
          amount: {
            quantity: 80,
            unit: "ml",
          },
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
          name: "去核黑橄榄",
          amount: {
            quantity: 50,
            unit: "g",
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
          name: "油浸凤尾鱼",
          amount: {
            quantity: 50,
            unit: "g",
          },
          optional: true,
          note: "碾成粗酱，提鲜",
        },
        {
          name: "新鲜罗勒",
          amount: {
            quantity: 8,
            unit: "片",
          },
        },
        {
          name: "帕玛森或干酪碎",
          amount: {
            quantity: 40,
            unit: "g",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "大锅盐水煮开，下面条约 10–11 分钟至 al dente，留 2 汤匙面汤。",
    "同时把刺山柑和凤尾鱼（如果用）碾成粗酱。番茄用手捏破出汁，和蒜末、橄榄、橄榄油、罗勒碎、面汤拌匀。",
    "沥干面条倒入酱里快速拌匀。装盘撒奶酪和整片罗勒。",
  ],
  tips: [
    "酱不进锅炒，靠番茄本身的酸甜和面汤乳化。",
    "不喜欢凤尾鱼可以去掉，盐要自己再尝一下。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsayrestaurants.com/recipes/spaghetti-crudaiola/",
    title: "Spaghetti Crudaiola（Union Street Café）",
  },
};
