import type { Recipe } from '../types';

/** 按 Bread Street Kitchen 汉堡：多种牛肉混合，少搅，热锅快煎，面包先烤。 */
export const xiShiJiaChangHanBao: Recipe = {
  id: "xi-shi-jia-chang-han-bao",
  name: "家常牛肉汉堡",
  category: "西餐",
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 25,
  difficulty: "中等",
  summary: "餐厅汉堡关键：肩肉、牛胸、短肋和一点肥肉混合，轻手捏饼；热锅每面约 2 分钟，芝士融化，面包一定要先烤。",
  ingredientGroups: [
    {
      name: "肉饼",
      items: [
        {
          name: "牛肩肉馅",
          amount: {
            quantity: 400,
            unit: "g",
          },
        },
        {
          name: "牛胸肉馅",
          amount: {
            quantity: 200,
            unit: "g",
          },
        },
        {
          name: "短肋肉馅",
          amount: {
            quantity: 200,
            unit: "g",
          },
          note: "买不到可用全肩肉 800g + 肥膘 80g",
          alternative: {
            name: "牛肩肉馅",
            amount: {
              quantity: 800,
              unit: "g",
            },
          },
        },
        {
          name: "牛肉肥膘末",
          amount: {
            quantity: 80,
            unit: "g",
          },
          optional: true,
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
            quantity: 3,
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
      ],
    },
    {
      name: "组装",
      items: [
        {
          name: "汉堡胚",
          amount: {
            quantity: 4,
            unit: "个",
          },
        },
        {
          name: "蒙特雷杰克或切达芝士",
          amount: {
            quantity: 8,
            unit: "片",
          },
        },
        {
          name: "生菜",
          amount: {
            quantity: 4,
            unit: "片",
          },
        },
        {
          name: "番茄",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切片",
        },
        {
          name: "酸黄瓜",
          amount: {
            quantity: 8,
            unit: "片",
          },
          optional: true,
        },
        {
          name: "凉拌卷心菜丝",
          amount: {
            quantity: 80,
            unit: "g",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "几种肉馅和肥膘用手轻轻混合，不要揉出筋。分成 4 份，先团圆再轻轻压成饼，室温放约 10 分钟。",
    "两面和侧面都撒足盐胡椒。热锅倒油，中火每面约 2 分钟（全熟约 5 分钟）。",
    "每块放 2 片芝士，盖盖或进烤架烤到融化。",
    "面包对半烤香。垫生菜番茄酸黄瓜和肉饼，盖上面包立刻吃。",
  ],
  tips: [
    "秘诀是肥瘦搭配，不要只买特瘦肉馅。",
    "面包烤过才不会被肉汁泡软。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsayrestaurants.com/recipes/bread-street-kitchen-burger/",
    title: "Bread Street Kitchen Burger",
  },
};
