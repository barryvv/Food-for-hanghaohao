import type { Recipe } from '../types';

/** 按戈登·拉姆齐公开的牛排做法改写：热锅封色，蒜香草黄油浇汁。 */
export const xiShiHuangYouNiuPai: Recipe = {
  id: "xi-shi-huang-you-niu-pai",
  name: "黄油煎牛排",
  category: "西餐",
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: "中等",
  summary: "拉姆齐家常牛排的核心：肉先回温、盐胡椒抹匀，热锅封色，最后用黄油、蒜和百里香浇汁，出锅歇几分钟再切。",
  ingredientGroups: [
    {
      name: "牛排",
      items: [
        {
          name: "肋眼或西冷牛排",
          amount: {
            quantity: 400,
            unit: "g",
          },
          note: "约 2 块，厚 2–2.5 厘米，提前 20 分钟回温",
        },
        {
          name: "海盐",
          amount: {
            quantity: 4,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 2,
            unit: "g",
          },
          note: "现磨更好",
        },
        {
          name: "橄榄油或花生油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
      ],
    },
    {
      name: "浇汁",
      items: [
        {
          name: "无盐黄油",
          amount: {
            quantity: 40,
            unit: "g",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
          note: "拍裂，可带皮",
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 4,
            unit: "枝",
          },
          alternative: {
            name: "迷迭香",
            amount: {
              quantity: 2,
              unit: "枝",
            },
          },
        },
      ],
    },
  ],
  steps: [
    "牛排提前约 20 分钟出冰箱回温。两面和侧面都抹上海盐、黑胡椒，轻轻按进肉里。",
    "厚底锅烧到刚冒烟，倒油铺匀。牛排离自己远的一侧下锅，先听清脆的滋啦声，不要急着翻。",
    "每面约 1–2 分钟翻一次，连脂肪边也立起来煎一下，让外皮均匀上色。",
    "转中火，放入黄油、拍裂的蒜和百里香。黄油起泡后倾斜锅，用勺子不断把热油浇到牛排上约 1 分钟。",
    "取出放到架子或盘里歇 5–8 分钟再切。汁水留在肉里，口感更嫩。",
  ],
  tips: [
    "肉太冷下锅，外面焦了里面还生，所以一定要回温。",
    "稀一点的牛排少浇一会儿；厚的可以封色后进 180°C 烤箱补几分钟。",
    "喜欢更有冲劲，可另做青酱或黑胡椒汁，但家常这一步黄油浇汁已经够用。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.youtube.com/watch?v=AmC9SmCBUj4",
    title: "How to Cook the Perfect Steak（Ultimate Cookery Course）",
  },
};
