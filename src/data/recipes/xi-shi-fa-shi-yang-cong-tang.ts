import type { Recipe } from '../types';

/** 按雅克·佩潘公开洋葱汤 gratinée：洋葱焦糖化，鸡汤，面包奶酪焗面。 */
export const xiShiFaShiYangCongTang: Recipe = {
  id: "xi-shi-fa-shi-yang-cong-tang",
  name: "法式洋葱汤",
  category: "西餐",
  servings: 2,
  totalMinutes: 55,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: "中等",
  summary: "佩潘家常版：黄油橄榄油慢炒洋葱上色，倒鸡汤煮开；碗底垫烤面包和奶酪，浇汤再盖一层奶酪进炉焗到起泡。",
  ingredientGroups: [
    {
      name: "汤",
      items: [
        {
          name: "洋葱",
          amount: {
            quantity: 300,
            unit: "g",
          },
          note: "约 1 个大的，粗切",
        },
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
            quantity: 8,
            unit: "g",
          },
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 700,
            unit: "ml",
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
      name: "焗面",
      items: [
        {
          name: "法棍片",
          amount: {
            quantity: 10,
            unit: "片",
          },
          note: "先烤干",
        },
        {
          name: "格鲁耶尔或瑞士奶酪",
          amount: {
            quantity: 150,
            unit: "g",
          },
          note: "擦丝",
        },
      ],
    },
  ],
  steps: [
    "烤箱预热 200°C。锅里橄榄油和黄油烧热，下洋葱中大火炒 2 分钟至透明，转小火继续炒约 12 分钟到焦糖色。",
    "倒入鸡汤，加胡椒（和需要的盐），大火煮开后再煮约 5 分钟。",
    "烤箱适用汤碗底部铺 5–6 片烤面包，撒一点奶酪，浇上热汤，再厚厚盖一层奶酪。",
    "碗放烤盘上进炉 25–30 分钟，至奶酪起泡金黄。取出歇 5 分钟再喝。",
  ],
  tips: [
    "有厚沿的法式汤碗更容易托住奶酪壳。",
    "只喝汤不焗面也可以，那就叫洋葱汤；加上面包奶酪才是 gratinée。",
  ],
  source: {
    author: "雅克·佩潘",
    url: "https://www.pbs.org/wnet/americanmasters/jacques-pepin-makes-onion-soup-gratinee/19360/",
    title: "Onion Soup Gratinée（American Masters: At Home）",
  },
};
