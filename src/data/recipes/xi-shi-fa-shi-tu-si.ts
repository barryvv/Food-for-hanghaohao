import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 法式吐司：厚片面包浸透蛋奶，先煎后烤。 */
export const xiShiFaShiTuSi: Recipe = {
  id: "xi-shi-fa-shi-tu-si",
  name: "法式吐司",
  category: "西餐",
  servings: 3,
  totalMinutes: 30,
  activeMinutes: 20,
  difficulty: "简单",
  summary: "厚切隔夜面包在蛋奶糊里泡透。黄油锅里两面煎上色，再进烤箱把里面的蛋液烤熟，外面脆、里面像布丁。",
  ingredientGroups: [
    {
      name: "吐司",
      items: [
        {
          name: "法棍或硬质面包",
          amount: {
            quantity: 6,
            unit: "片",
          },
          note: "约 2.5 厘米厚，隔夜更好",
        },
        {
          name: "鸡蛋",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
        {
          name: "牛奶",
          amount: {
            quantity: 120,
            unit: "ml",
          },
        },
        {
          name: "香草精",
          amount: {
            quantity: 5,
            unit: "ml",
          },
        },
        {
          name: "肉桂粉",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
        {
          name: "多香果粉",
          amount: {
            quantity: 0.5,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "盐",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
        },
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
          },
          note: "煎的时候按需补",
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
    "烤箱预热到 200°C。鸡蛋、牛奶、香草精、肉桂、多香果和盐打匀。",
    "面包片放进蛋糊里翻面，泡到完全浸透，不要只蘸一下。",
    "平底锅中火化黄油，分批把面包每面煎约 3 分钟到金黄，移到烤盘。",
    "进烤箱烤 12–15 分钟，外面脆、微微鼓起。配枫糖浆。",
  ],
  tips: [
    "普通软吐司泡了会散，要用有骨架的面包。",
    "只在锅里煎，里面的蛋液不容易熟透，外面却容易焦。",
    "隔夜或稍微风干的面包更吸蛋糊。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=1zyJT-PiqUA",
    title: "French Toast - Do you really know how to make it?",
  },
};
