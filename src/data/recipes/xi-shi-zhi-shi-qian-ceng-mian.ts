import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 牛肉芝士千层面：香肠牛肉酱、乳清芝士层，烤箱烤透。 */
export const xiShiZhiShiQianCengMian: Recipe = {
  id: "xi-shi-zhi-shi-qian-ceng-mian",
  name: "芝士千层面",
  category: "西餐",
  servings: 8,
  totalMinutes: 240,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: "较难",
  summary: "意大利香肠和牛肉炒香，加蘑菇和大量番茄酱小火炖软。千层面皮、肉酱和乳清芝士一层层铺，表面再铺马苏里拉和帕玛森。",
  ingredientGroups: [
    {
      name: "肉酱",
      items: [
        {
          name: "瘦牛肉馅",
          amount: {
            quantity: 680,
            unit: "g",
          },
        },
        {
          name: "意大利香肠馅",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
        {
          name: "蘑菇",
          amount: {
            quantity: 227,
            unit: "g",
          },
          note: "粗切",
        },
        {
          name: "盐",
          amount: {
            quantity: 5,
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
          name: "意大利混合香草",
          amount: {
            quantity: 0.5,
            unit: "小勺",
          },
          optional: true,
        },
        {
          name: "辣椒片",
          amount: {
            quantity: 0.25,
            unit: "小勺",
          },
        },
        {
          name: "番茄酱",
          amount: {
            quantity: 1440,
            unit: "ml",
          },
          note: "约 6 杯",
        },
        {
          name: "水",
          amount: {
            quantity: 60,
            unit: "ml",
          },
          note: "酱太稠时补",
          optional: true,
        },
      ],
    },
    {
      name: "芝士馅",
      items: [
        {
          name: "鸡蛋",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
        {
          name: "全脂乳清芝士",
          amount: {
            quantity: 907,
            unit: "g",
          },
        },
        {
          name: "新鲜马苏里拉",
          amount: {
            quantity: 227,
            unit: "g",
          },
          note: "切丁，拌馅用",
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 60,
            unit: "g",
          },
        },
        {
          name: "欧芹",
          amount: {
            quantity: 15,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 5,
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
        },
      ],
    },
    {
      name: "铺层",
      items: [
        {
          name: "千层面皮",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
        {
          name: "新鲜马苏里拉",
          amount: {
            quantity: 113,
            unit: "g",
          },
          note: "铺面",
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 45,
            unit: "g",
          },
          note: "铺面",
        },
      ],
    },
  ],
  steps: [
    "大锅中火把牛肉和香肠炒散炒香。下蘑菇、盐、胡椒、香草和辣椒片，把水分收干。",
    "倒入番茄酱，小火炖约 2 小时，肉要软，酱要稠。太稠就补一点水。撇油，尝味。",
    "酱快好时煮千层面皮到有咬劲，沥干摊开。同时打蛋，拌入乳清芝士、马苏里拉丁、帕玛森、欧芹和调味。",
    "烤箱预热到 190°C。深烤盘先铺一层肉酱，再铺面皮、一半芝士馅。重复一次。再铺肉酱、面皮和剩下的肉酱。",
    "表面撒马苏里拉和帕玛森。盖锡纸烤约 30 分钟，揭开再烤 30–35 分钟到金黄起泡。静置至少 20 分钟再切。",
  ],
  tips: [
    "酱不够，千层面会干。宁可多一点酱。",
    "乳清芝士要用全脂的，口感才润。",
    "刚出炉就切会塌，要等它定型。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=BFrkRFgHLVk",
    title: "How to Make Beef & Cheese Lasagna",
  },
};
