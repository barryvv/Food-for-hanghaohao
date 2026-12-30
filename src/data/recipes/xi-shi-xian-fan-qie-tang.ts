import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 鲜番茄汤配脆芝士吐司：番茄自己出汁慢煮，过筛，配烤箱芝士面包。 */
export const xiShiXianFanQieTang: Recipe = {
  id: "xi-shi-xian-fan-qie-tang",
  name: "鲜番茄汤",
  category: "西餐",
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 25,
  difficulty: "简单",
  summary: "黄油和橄榄油里先煸蒜和一条凤尾鱼，倒入切开的熟番茄，小火煮到塌软。过筛去掉皮籽，配烤到芝士焦边的面包片。",
  ingredientGroups: [
    {
      name: "汤",
      items: [
        {
          name: "熟番茄",
          amount: {
            quantity: 1588,
            unit: "g",
          },
          note: "去蒂，大的对半切",
        },
        {
          name: "无盐黄油",
          amount: {
            quantity: 56,
            unit: "g",
          },
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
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
        {
          name: "凤尾鱼",
          amount: {
            quantity: 1,
            unit: "条",
          },
          note: "提鲜，可省略但原做法有",
          optional: true,
        },
        {
          name: "盐",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "辣椒片",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
      ],
    },
    {
      name: "芝士吐司",
      items: [
        {
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "意大利面包",
          amount: {
            quantity: 8,
            unit: "片",
          },
        },
        {
          name: "新鲜罗勒",
          amount: {
            quantity: 10,
            unit: "g",
          },
          note: "切细丝",
        },
        {
          name: "白切达芝士碎",
          amount: {
            quantity: 170,
            unit: "g",
          },
        },
      ],
    },
  ],
  steps: [
    "锅里中大火融化黄油和橄榄油，下蒜和凤尾鱼炒 45–60 秒，不要让蒜变色。",
    "倒入番茄和流出的汁，加盐和辣椒片。不断翻动，直到番茄出汁并开始塌软。",
    "转中小火煮约 45 分钟，直到像粗番茄酱。",
    "同时烤箱预热到 230°C。烤盘淋橄榄油，放面包片，铺罗勒和切达，烤 15–20 分钟到芝士焦边。",
    "番茄汤过筛，用勺背把果肉压过去，丢掉皮和籽。汤倒回锅里可再煮浓一点，配芝士吐司。",
  ],
  tips: [
    "番茄要熟，汤才会甜。",
    "过筛不是必须，但口感更干净。",
    "这条汤几乎全是番茄，调味不要抢。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=4fPYsw8XVm8",
    title: "Fresh Tomato Soup with Crispy Cheese Toast",
  },
};
