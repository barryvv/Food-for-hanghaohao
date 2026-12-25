import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 肉丸风味肉饼：牛奶泡面包糠，和牛肉、帕玛森做成一条，浇番茄酱烤。 */
export const xiShiFanQieJiangRouBing: Recipe = {
  id: "xi-shi-fan-qie-jiang-rou-bing",
  name: "番茄酱烤肉饼",
  category: "西餐",
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: "中等",
  summary: "洋葱黄油炒软。面包糠用牛奶泡开，挤掉多余奶，和牛肉、鸡蛋、欧芹、帕玛森拌匀，做成一条，浇番茄酱进烤箱烤透。",
  ingredientGroups: [
    {
      name: "肉饼",
      items: [
        {
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
          },
        },
        {
          name: "洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切丁",
        },
        {
          name: "盐",
          amount: {
            quantity: 2,
            unit: "g",
          },
          note: "炒洋葱时先放一点",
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
          name: "干面包糠",
          amount: {
            quantity: 90,
            unit: "g",
          },
          note: "不要烤过的那种",
        },
        {
          name: "牛奶",
          amount: {
            quantity: 360,
            unit: "ml",
          },
          note: "泡面包糠，多余的挤掉",
        },
        {
          name: "牛肩肉馅",
          amount: {
            quantity: 907,
            unit: "g",
          },
        },
        {
          name: "欧芹",
          amount: {
            quantity: 20,
            unit: "g",
          },
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 57,
            unit: "g",
          },
        },
        {
          name: "鸡蛋",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 10,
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
      name: "烤",
      items: [
        {
          name: "番茄酱",
          amount: {
            quantity: 720,
            unit: "ml",
          },
        },
      ],
    },
  ],
  steps: [
    "烤箱预热到 165°C，烤盘抹油。",
    "锅里倒油和黄油，洋葱加一小撮盐炒 5–10 分钟到软、微黄。下蒜炒 30 秒，放凉。",
    "面包糠倒入牛奶泡 15–20 分钟。用手轻轻挤掉多余奶。",
    "牛肉、放凉的洋葱、欧芹、帕玛森、鸡蛋、盐、胡椒和卡宴拌匀，再拌入面包糠，不要过度揉。",
    "在烤盘里做成约 8×10×25 厘米的长条，浇上番茄酱。烤约 70 分钟，中心到 70°C。静置至少 10 分钟再切。",
  ],
  tips: [
    "面包糠比普通肉饼多，口感更软更润。",
    "挤面包糠不要太狠，太干肉饼会柴。",
    "原视频后来试过在酱里加大量香醋，味道不好，家里用普通番茄酱就行。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=5_mNozo4yqM",
    title: "Prison-Style Meatloaf - Special Meatball Loaf Recipe",
  },
};
