import type { Recipe } from '../types';

/** 按拉姆齐 Kitchen Heaven / Times 版凯撒：蒜油乳液沙拉酱，脆面包丁，少用手揉叶子。 */
export const xiShiKaiSaShaLa: Recipe = {
  id: "xi-shi-kai-sa-sha-la",
  name: "凯撒沙拉",
  category: "西餐",
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 25,
  difficulty: "中等",
  summary: "罗马生菜心、烤面包丁、帕玛森和凤尾鱼；酱是蒜、蛋、第戎芥末、柠檬、凤尾鱼和橄榄油打成的乳液，可加一丁点热水调稀。",
  ingredientGroups: [
    {
      name: "沙拉",
      items: [
        {
          name: "罗马生菜或小宝石生菜",
          amount: {
            quantity: 2,
            unit: "棵",
          },
          note: "取菜心，洗净擦干",
        },
        {
          name: "恰巴塔或法棍",
          amount: {
            quantity: 120,
            unit: "g",
          },
          note: "去皮切丁",
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
          },
          note: "烤面包用",
        },
        {
          name: "帕玛森",
          amount: {
            quantity: 40,
            unit: "g",
          },
          note: "刨片",
        },
        {
          name: "油浸凤尾鱼",
          amount: {
            quantity: 8,
            unit: "条",
          },
          optional: true,
          note: "装饰",
        },
      ],
    },
    {
      name: "酱",
      items: [
        {
          name: "蒜",
          amount: {
            quantity: 2,
            unit: "瓣",
          },
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 150,
            unit: "ml",
          },
        },
        {
          name: "鸡蛋",
          amount: {
            quantity: 1,
            unit: "个",
          },
        },
        {
          name: "第戎芥末",
          amount: {
            quantity: 8,
            unit: "g",
          },
        },
        {
          name: "柠檬汁",
          amount: {
            quantity: 20,
            unit: "ml",
          },
        },
        {
          name: "凤尾鱼",
          amount: {
            quantity: 2,
            unit: "条",
          },
          note: "切碎打进酱",
        },
        {
          name: "帕玛森粉",
          amount: {
            quantity: 15,
            unit: "g",
          },
        },
        {
          name: "热水",
          amount: {
            quantity: 15,
            unit: "ml",
          },
          optional: true,
          note: "酱太稠时滴入",
        },
        {
          name: "海盐",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
      ],
    },
  ],
  steps: [
    "烤箱 200°C。面包丁拌橄榄油、盐胡椒，烤 4–5 分钟至金脆。",
    "蒜片可先在少量油里温热浸香再滤掉（可选）。蛋、芥末、柠檬汁、凤尾鱼、帕玛森粉打匀，慢慢淋入橄榄油成乳液；太稠加几滴热水，尝盐。",
    "生菜撕开或切段入大碗，倒酱轻轻滚动裹匀，少用手揉搓。",
    "装盘，撒面包丁、帕玛森片和整条凤尾鱼。",
  ],
  tips: [
    "菜心比外叶更脆、更甜，外层老叶可以去掉。",
    "酱偏咸，因为有凤尾鱼和奶酪，盐要少放。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.thetimes.com/travel/destinations/uk-travel/england/london-travel/the-ultimate-caesar-salad-w388mfdwzd6",
    title: "The Ultimate Caesar Salad（Kitchen Heaven）",
  },
};
