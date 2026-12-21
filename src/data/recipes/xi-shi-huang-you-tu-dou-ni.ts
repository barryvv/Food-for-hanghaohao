import type { Recipe } from '../types';

/** 按拉姆齐餐厅土豆泥：热土豆过泥器，倒入温热奶黄油奶油。 */
export const xiShiHuangYouTuDouNi: Recipe = {
  id: "xi-shi-huang-you-tu-dou-ni",
  name: "黄油土豆泥",
  category: "西餐",
  servings: 4,
  totalMinutes: 35,
  activeMinutes: 25,
  difficulty: "简单",
  summary: "黄皮土豆切小块煮软，趁热过泥器；一边把黄油、全脂奶和奶油温热，倒进去搅到顺滑。",
  ingredientGroups: [
    {
      name: "土豆泥",
      items: [
        {
          name: "黄皮或 Desiree 土豆",
          amount: {
            quantity: 1000,
            unit: "g",
          },
          note: "去皮切 1 厘米丁",
        },
        {
          name: "黄油",
          amount: {
            quantity: 75,
            unit: "g",
          },
        },
        {
          name: "全脂牛奶",
          amount: {
            quantity: 100,
            unit: "ml",
          },
        },
        {
          name: "淡奶油",
          amount: {
            quantity: 100,
            unit: "ml",
          },
        },
        {
          name: "海盐",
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
      ],
    },
  ],
  steps: [
    "盐水煮开，下土豆丁盖盖煮约 15 分钟至软。",
    "同时小锅把黄油、牛奶、奶油温到刚冒泡，不要大滚。",
    "土豆沥干，尽快趁热过泥器或捣碎回锅。倒入温热奶黄油液搅匀，盐胡椒调味。",
  ],
  tips: [
    "土豆越热过泥越蓬松；凉了再搅容易坨。",
    "不要用料理机打，会变成胶水状。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.gordonramsayrestaurants.com/recipes/decadent-mashed-potatoes-with-three-variations/",
    title: "Decadent Mashed Potatoes",
  },
};
