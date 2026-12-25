import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 帕玛森鸡焗：整块鸡胸铺番茄酱、面包丁和双层芝士进烤箱。 */
export const xiShiPaMaSenKaoJiJu: Recipe = {
  id: "xi-shi-pa-ma-sen-kao-ji-ju",
  name: "帕玛森烤鸡焗",
  category: "西餐",
  servings: 6,
  totalMinutes: 55,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "鸡胸抹盐胡椒，可选先煎上色。烤盘刷橄榄油，铺番茄酱，夹一层芝士、蒜香面包丁，再盖一层芝士，烤箱烤到鸡胸熟透。",
  ingredientGroups: [
    {
      name: "鸡",
      items: [
        {
          name: "去骨去皮鸡胸",
          amount: {
            quantity: 6,
            unit: "块",
          },
          note: "尽量一样大",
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
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
          note: "刷烤盘，也可先煎鸡",
        },
      ],
    },
    {
      name: "焗面",
      items: [
        {
          name: "蒜",
          amount: {
            quantity: 2,
            unit: "瓣",
          },
          note: "酱里蒜不够时拍碎铺底",
          optional: true,
        },
        {
          name: "辣椒片",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
        {
          name: "番茄酱",
          amount: {
            quantity: 600,
            unit: "ml",
          },
        },
        {
          name: "新鲜罗勒",
          amount: {
            quantity: 15,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "马苏里拉芝士碎",
          amount: {
            quantity: 227,
            unit: "g",
          },
          note: "分两次撒",
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 85,
            unit: "g",
          },
          note: "分两次撒",
        },
        {
          name: "蒜香面包丁",
          amount: {
            quantity: 142,
            unit: "g",
          },
        },
      ],
    },
  ],
  steps: [
    "烤箱预热到 175°C。鸡胸两面撒盐和黑胡椒。有时间可先用橄榄油把表面煎上色。",
    "约 23×33 厘米烤盘刷橄榄油，喜欢的话加辣椒片和拍碎的蒜。鸡胸排进去，厚的一头错开。",
    "均匀浇上番茄酱，有罗勒就撒上。先撒一半帕玛森和一半马苏里拉。",
    "铺上面包丁并轻轻按进酱里，再撒剩下的马苏里拉，最后撒剩下的帕玛森。",
    "烤约 35 分钟。厚鸡胸用温度计，中心到约 68°C 再取出，静置 10 分钟。",
  ],
  tips: [
    "冷冻后还冰着的鸡胸会烤不熟，最好先回温或先煎一下。",
    "超市鸡胸大小差很多，时间只作参考。",
    "面包丁要小块，才能嵌进酱和芝士里。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=Ml6GGWqRlSA",
    title: "Chicken Parmesan Casserole",
  },
};
