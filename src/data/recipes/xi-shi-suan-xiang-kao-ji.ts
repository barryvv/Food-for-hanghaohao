import type { Recipe } from '../types';

/** 按拉姆齐公开烤鸡思路：柠檬蒜香草填腔，先焖后揭箔脆皮。 */
export const xiShiSuanXiangKaoJi: Recipe = {
  id: "xi-shi-suan-xiang-kao-ji",
  name: "蒜香烤鸡",
  category: "西餐",
  servings: 4,
  totalMinutes: 105,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: "中等",
  summary: "整鸡抹盐胡椒和橄榄油，腔里塞柠檬、蒜和百里香；先盖箔焖熟，再揭开把皮烤脆，盘底汁可滤出来浇。",
  ingredientGroups: [
    {
      name: "鸡",
      items: [
        {
          name: "整鸡",
          amount: {
            quantity: 1.5,
            unit: "kg",
          },
          note: "洗净擦干",
        },
        {
          name: "海盐",
          amount: {
            quantity: 8,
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
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "甜椒粉",
          amount: {
            quantity: 5,
            unit: "g",
          },
          optional: true,
          note: "拉姆齐常用，上色提香",
        },
      ],
    },
    {
      name: "填腔与烤盘",
      items: [
        {
          name: "柠檬",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "对半",
        },
        {
          name: "蒜",
          amount: {
            quantity: 1,
            unit: "头",
          },
          note: "掰开拍裂",
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 6,
            unit: "枝",
          },
        },
        {
          name: "白葡萄酒",
          amount: {
            quantity: 200,
            unit: "ml",
          },
          alternative: {
            name: "清水",
            amount: {
              quantity: 200,
              unit: "ml",
            },
          },
        },
        {
          name: "清水",
          amount: {
            quantity: 200,
            unit: "ml",
          },
        },
      ],
    },
  ],
  steps: [
    "烤箱预热到 180°C。鸡内外擦干，全身和腔里抹盐、胡椒，再抹橄榄油；喜欢的话再撒一点甜椒粉搓匀。",
    "柠檬对半塞进腔里，再塞几瓣拍裂的蒜和几枝百里香。翅尖、脚尖可折好或剪掉，方便摆盘。",
    "烤盘倒入白酒和清水，放进鸡，盘边再撒几枝百里香。锡箔盖严，进炉约 60 分钟。",
    "揭开锡箔，再烤约 30 分钟，皮金黄发脆。大腿最深处扎一下，汁清就是好了。",
    "取出歇 10–15 分钟再剁。盘底汤汁挤进烤软的柠檬，过滤后浇在鸡肉上。",
  ],
  tips: [
    "先盖箔是为了蒸汽焖透，后半段揭开才脆皮。",
    "腔里塞满比空着烤更均匀，也更不容易干。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.youtube.com/watch?v=SrpR1qH3NN4",
    title: "Stuffed Roast Chicken with Chorizo",
  },
};
