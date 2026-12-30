import type { Recipe } from '../types';

/** 按 MOMables YouTube 家庭煎饼：泡打粉面糊，平底锅小火烙。 */
export const xiShiMeiShiJianBing: Recipe = {
  id: "xi-shi-mei-shi-jian-bing",
  name: "美式煎饼",
  category: "西餐",
  servings: 4,
  totalMinutes: 25,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "面粉、泡打粉、糖和盐先拌匀，再和牛奶、鸡蛋、融化黄油、香草精轻轻合成稠糊。平底锅中火烙，表面冒泡再翻面。",
  ingredientGroups: [
    {
      name: "面糊",
      items: [
        {
          name: "中筋面粉",
          amount: {
            quantity: 180,
            unit: "g",
          },
          note: "约 1.5 杯，用勺舀平",
        },
        {
          name: "泡打粉",
          amount: {
            quantity: 10,
            unit: "g",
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
          name: "白糖",
          amount: {
            quantity: 25,
            unit: "g",
          },
        },
        {
          name: "牛奶",
          amount: {
            quantity: 300,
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
          name: "黄油",
          amount: {
            quantity: 42,
            unit: "g",
          },
          note: "融化",
        },
        {
          name: "香草精",
          amount: {
            quantity: 10,
            unit: "ml",
          },
          optional: true,
        },
      ],
    },
    {
      name: "配",
      items: [
        {
          name: "黄油",
          amount: {
            quantity: 20,
            unit: "g",
          },
          note: "抹锅和上桌",
          optional: true,
        },
        {
          name: "枫糖浆",
          amount: {
            quantity: 60,
            unit: "ml",
          },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    "大碗拌匀面粉、泡打粉、盐和糖。另一碗打匀牛奶、鸡蛋、融化黄油和香草精。",
    "湿料倒进干料，用叉子拌到面粉纹消失即可，留几颗小疙瘩。不要使劲搅。",
    "平底锅中火预热，抹一点黄油。每张舀约 60 毫升面糊。",
    "第一面烙 2 分钟左右，边缘定型、表面冒泡再翻面，另一面再烙 1–2 分钟。分批烙完，配黄油和糖浆。",
  ],
  tips: [
    "面粉不要压实了舀，否则煎饼会硬。",
    "面糊越搅越扁，拌匀就停。",
    "锅太热就先关火降温，再继续烙。",
  ],
  source: {
    author: "MOMables",
    url: "https://www.youtube.com/watch?v=gcgD4r-2TT8",
    title: "The Best Homemade Pancakes From Scratch",
  },
};
