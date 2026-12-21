import type { Recipe } from '../types';

/** 按拉姆齐 MasterClass 鸡胸：回温、皮朝下封色，黄油浇汁，烤箱收尾。 */
export const xiShiXiangJianJiXiong: Recipe = {
  id: "xi-shi-xiang-jian-ji-xiong",
  name: "香煎鸡胸",
  category: "西餐",
  servings: 2,
  totalMinutes: 35,
  activeMinutes: 20,
  difficulty: "中等",
  summary: "带皮鸡胸先回温；热锅皮朝下不动，加蒜和百里香，翻面黄油浇汁，再皮朝下进烤箱烤熟。",
  ingredientGroups: [
    {
      name: "鸡胸",
      items: [
        {
          name: "带皮去骨鸡胸",
          amount: {
            quantity: 400,
            unit: "g",
          },
          note: "约 2 块，回温",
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
        },
        {
          name: "葡萄籽油或植物油",
          amount: {
            quantity: 20,
            unit: "ml",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
          note: "拍裂",
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 6,
            unit: "枝",
          },
        },
        {
          name: "黄油",
          amount: {
            quantity: 60,
            unit: "g",
          },
        },
      ],
    },
  ],
  steps: [
    "鸡胸至少提前几分钟出冰箱，两面抹盐胡椒。烤箱预热 220°C。",
    "厚底锅大火烧热倒油，皮朝下入锅（先轻触听滋啦再放下）。倒入蒜和百里香，转中火，约 4 分钟不要挪动，直到皮边缘上色松开。",
    "翻面，下黄油，不断浇汁约 3 分钟。再翻回皮朝下。",
    "整锅进烤箱 8–10 分钟，至熟透（中心约 74°C）。取出歇几分钟再切。",
  ],
  tips: [
    "千万别冷肉下锅，外焦里生最常见。",
    "锅里剩余黄油蒜香可滤油后做简单酱汁。",
  ],
  source: {
    author: "戈登·拉姆齐",
    url: "https://www.masterclass.com/articles/gordon-ramsays-secret-to-cooking-chicken",
    title: "Gordon Ramsay's Secret to Cooking Chicken（MasterClass）",
  },
};
