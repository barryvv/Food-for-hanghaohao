import type { Recipe } from '../types';

/** 按 The F Word 脆皮三文鱼：划皮、皮朝下压平、黄油蒜百里香收尾。 */
export const xiShiNingMengSanWenYu: Recipe = {
  id: "xi-shi-ning-meng-san-wen-yu",
  name: "脆皮柠檬三文鱼",
  category: "西餐",
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  difficulty: "中等",
  summary: "带皮三文鱼浅划几刀，盐胡椒抹进刀口；热锅皮朝下压平煎脆，翻面后下黄油、蒜和百里香浇汁，出锅挤柠檬。",
  ingredientGroups: [
    {
      name: "鱼",
      items: [
        {
          name: "带皮三文鱼排",
          amount: {
            quantity: 350,
            unit: "g",
          },
          note: "约 2 块，回温、擦干",
        },
        {
          name: "海盐",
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
        {
          name: "辣椒粉或卡真香料",
          amount: {
            quantity: 2,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
      ],
    },
    {
      name: "收尾",
      items: [
        {
          name: "黄油",
          amount: {
            quantity: 20,
            unit: "g",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 2,
            unit: "瓣",
          },
          note: "拍裂",
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 4,
            unit: "枝",
          },
        },
        {
          name: "柠檬",
          amount: {
            quantity: 1,
            unit: "个",
          },
        },
      ],
    },
  ],
  steps: [
    "鱼回温，皮面擦干。浅划 3–4 刀，只划破皮。盐、胡椒（和少许香料）揉进刀口和肉面。",
    "锅先烧热再倒油。皮朝下入锅，用铲子轻轻压 15–20 秒，让皮贴锅。中火煎约 5–6 分钟至皮金脆。",
    "翻面再煎约 1 分钟。加黄油、蒜、百里香，转小火浇汁约半分钟。",
    "出锅皮朝上装盘，往刀口挤柠檬汁。",
  ],
  tips: [
    "皮朝下先煎，能保护鱼肉不易老，也更容易脆皮。",
    "刀不要划太深，否则鱼容易过熟。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.youtube.com/watch?v=rR9wq5uN_q8",
    title: "Flavorful Salmon And Sides（The F Word）",
  },
};
