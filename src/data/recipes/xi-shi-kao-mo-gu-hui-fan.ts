import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 烤箱蘑菇烩饭：先炒香，中段进烤箱，出炉再收汁。 */
export const xiShiKaoMoGuHuiFan: Recipe = {
  id: "xi-shi-kao-mo-gu-hui-fan",
  name: "烤蘑菇烩饭",
  category: "西餐",
  servings: 4,
  totalMinutes: 45,
  activeMinutes: 25,
  difficulty: "中等",
  summary: "蘑菇和洋葱用黄油炒香，意大利米吸第一轮汤后进烤箱。出炉再加汤和奶油，拌帕玛森和细香葱。",
  ingredientGroups: [
    {
      name: "烩饭",
      items: [
        {
          name: "黄油",
          amount: {
            quantity: 42,
            unit: "g",
          },
        },
        {
          name: "蘑菇",
          amount: {
            quantity: 200,
            unit: "g",
          },
          note: "切丁，约 3 杯",
        },
        {
          name: "黄洋葱",
          amount: {
            quantity: 0.5,
            unit: "个",
          },
          note: "切丁",
        },
        {
          name: "盐",
          amount: {
            quantity: 4,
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
          optional: true,
        },
        {
          name: "意大利烩饭米",
          amount: {
            quantity: 185,
            unit: "g",
          },
          note: "卡纳罗利或阿博里奥",
        },
        {
          name: "鸡汤",
          amount: {
            quantity: 600,
            unit: "ml",
          },
          note: "分次加入",
        },
        {
          name: "淡奶油",
          amount: {
            quantity: 150,
            unit: "ml",
          },
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 45,
            unit: "g",
          },
        },
        {
          name: "细香葱",
          amount: {
            quantity: 8,
            unit: "g",
          },
        },
      ],
    },
  ],
  steps: [
    "烤箱预热到 200°C。可进烤箱的平底锅中大火化黄油，下蘑菇和盐，炒到水分收干并上色。",
    "转中火下洋葱、黑胡椒和卡宴，炒到洋葱变软。倒入米，炒到每粒都裹上黄油，补一点盐。",
    "倒入约 240 毫升鸡汤，中大火炒到汤被吸收。再倒 240 毫升，搅到微沸。",
    "整锅进烤箱约 15 分钟，米应接近熟但仍有一点硬心。拿回炉上。",
    "剩下的汤和大部分奶油混合倒入，中火不停搅 1–2 分钟到米软。离火，淋剩下的奶油，拌帕玛森和细香葱。",
  ],
  tips: [
    "用阿博里奥米的话，烤箱时间可先按 10 分钟检查。",
    "出炉时米应是八九成熟，最后这一搅才会出那层酱。",
    "芝士要用块状现擦。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=C4fTD4EukUo",
    title: "Baked Mushroom Risotto",
  },
};
