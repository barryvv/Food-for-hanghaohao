import type { Recipe } from '../types';

/** 按拉姆齐官网烤根茎菜：先锅里上色，黄油鸡汤，进炉烤软，香草收尾。 */
export const xiShiXiangCaoKaoShiShu: Recipe = {
  id: "xi-shi-xiang-cao-kao-shi-shu",
  name: "香草烤时蔬",
  category: "西餐",
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "胡萝卜、防风草、洋葱等先大火煎上色，加姜片和黄油、少许鸡汤，进高温烤箱烤软，出炉再拌香草黄油。",
  ingredientGroups: [
    {
      name: "蔬菜",
      items: [
        {
          name: "胡萝卜",
          amount: {
            quantity: 500,
            unit: "g",
          },
          note: "洗净对半",
        },
        {
          name: "防风草或芜菁",
          amount: {
            quantity: 300,
            unit: "g",
          },
          note: "切类似大小",
        },
        {
          name: "红洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切厚瓣",
        },
        {
          name: "新鲜姜",
          amount: {
            quantity: 20,
            unit: "g",
          },
          note: "切片",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "黄油",
          amount: {
            quantity: 60,
            unit: "g",
          },
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 80,
            unit: "ml",
          },
        },
        {
          name: "迷迭香",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "百里香",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "海盐",
          amount: {
            quantity: 4,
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
          name: "柠檬皮",
          amount: {
            quantity: 1,
            unit: "个",
          },
          optional: true,
          note: "擦丝",
        },
      ],
    },
  ],
  steps: [
    "烤箱预热 220°C。大烤箱锅或铸铁锅大火倒油，蔬菜分批煎到表面焦糖色，撒盐胡椒。",
    "加姜片和一半黄油，融化后沿锅倒一点鸡汤刚铺底，煮开。",
    "整锅进炉烤到蔬菜熟透（约 15–20 分钟，视大小）。",
    "出炉拌入剩余黄油、香草碎和柠檬皮，趁热吃。",
  ],
  tips: [
    "切块大小尽量一致，才不会有的糊有的生。",
    "也可全程炉上翻炒，注意补汤、别糊底。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsay.com/gr/recipes/roastedrootvegetables/",
    title: "Roasted Root Vegetables with Crushed Pepitas",
  },
};
