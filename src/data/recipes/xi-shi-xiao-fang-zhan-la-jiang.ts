import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 消防站辣酱配玉米面包盖：牛肉辣酱炖好，铺玉米面糊进烤箱。 */
export const xiShiXiaoFangZhanLaJiang: Recipe = {
  id: "xi-shi-xiao-fang-zhan-la-jiang",
  name: "玉米面包辣酱焗",
  category: "西餐",
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: "中等",
  summary: "牛肉末和洋葱炒香，加辣椒粉、孜然和番茄炖一小时，中途下芸豆。倒进烤盘，铺上加了芝士的玉米面包糊，烤到表面金黄。",
  ingredientGroups: [
    {
      name: "辣酱",
      items: [
        {
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
        {
          name: "牛肉馅",
          amount: {
            quantity: 907,
            unit: "g",
          },
          note: "八分瘦更好",
        },
        {
          name: "黄洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切丁",
        },
        {
          name: "盐",
          amount: {
            quantity: 10,
            unit: "g",
          },
        },
        {
          name: "中筋面粉",
          amount: {
            quantity: 16,
            unit: "g",
          },
        },
        {
          name: "波布拉诺辣椒",
          amount: {
            quantity: 75,
            unit: "g",
          },
          note: "切丁，也可用青椒",
          alternative: {
            name: "青椒",
            amount: {
              quantity: 75,
              unit: "g",
            },
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
          note: "拍碎或切末",
        },
        {
          name: "辣椒粉",
          amount: {
            quantity: 22,
            unit: "g",
          },
        },
        {
          name: "孜然粉",
          amount: {
            quantity: 4,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 4,
            unit: "g",
          },
        },
        {
          name: "卡宴辣椒粉",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
        {
          name: "干牛至",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
        {
          name: "火烤番茄丁罐头",
          amount: {
            quantity: 425,
            unit: "g",
          },
        },
        {
          name: "火烤碎番茄罐头",
          amount: {
            quantity: 425,
            unit: "g",
          },
        },
        {
          name: "清水",
          amount: {
            quantity: 480,
            unit: "ml",
          },
          note: "可用空番茄罐量",
        },
        {
          name: "芸豆罐头",
          amount: {
            quantity: 454,
            unit: "g",
          },
          note: "沥干洗净",
        },
      ],
    },
    {
      name: "玉米面包盖",
      items: [
        {
          name: "玉米松饼粉",
          amount: {
            quantity: 425,
            unit: "g",
          },
          note: "两盒常见预拌粉",
        },
        {
          name: "白切达芝士碎",
          amount: {
            quantity: 113,
            unit: "g",
          },
          note: "一半拌糊，一半撒面",
        },
        {
          name: "牛奶",
          amount: {
            quantity: 240,
            unit: "ml",
          },
        },
        {
          name: "鸡蛋",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
      ],
    },
    {
      name: "配",
      items: [
        {
          name: "酸奶油",
          amount: {
            quantity: 60,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "香菜",
          amount: {
            quantity: 15,
            unit: "g",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "大锅倒油，下牛肉、洋葱和盐，大火炒约 5 分钟，把肉压成小粒。撒面粉再炒 2 分钟。",
    "加入辣椒、蒜、辣椒粉、孜然、黑胡椒、卡宴和牛至，炒 2–3 分钟。倒入两种番茄和清水，煮开后转中小火。",
    "炖 30 分钟后下芸豆，再炖约 30 分钟。尝味，太稠就补一点水。",
    "烤箱预热到 200°C。辣酱倒进深烤盘，上面至少留 2.5 厘米。",
    "玉米松饼粉、一半芝士、牛奶和鸡蛋搅匀，铺在辣酱上，再撒剩下的芝士。烤约 30 分钟，竹签插入玉米面包不粘即可。",
    "稍晾，配酸奶油和香菜。",
  ],
  tips: [
    "面粉是为了让焗烤时的汁更稠，不是传统辣酱的必须步骤。",
    "玉米面包糊要铺满，才不会有辣酱露出来烤干。",
    "这锅量比较大，烤盘装不下就留一点第二天吃。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=1-G5XQXpXxs",
    title: "Firehouse Chili & Cornbread Casserole",
  },
};
