import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const wuRenYueBing: Recipe = {
  id: 'wu-ren-yue-bing',
  name: '五仁月饼',
  category: '烘焙',
  servings: 10,
  totalMinutes: 120,
  activeMinutes: 60,
  timeApproximate: true,
  difficulty: '较难',
  summary: '十个中等月饼。皮用蜂蜜或转化糖浆。馅是六种果仁加果脯，水是 20 到 30 克。',
  ingredientGroups: [
    {
      name: '饼皮',
      items: [
        {
          name: '蜂蜜',
          amount: { quantity: 75, unit: 'g' },
          alternative: {
            name: '转化糖浆',
            amount: { quantity: 75, unit: 'g' },
          },
        },
        {
          name: '油',
          amount: { quantity: 35, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '枧水',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '核桃仁',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '花生仁',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '黑白芝麻',
          amount: { quantity: 40, unit: 'g' },
          note: '两种一共',
        },
        {
          name: '松子',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '南瓜籽',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '葵花籽',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '糖柑橘皮',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '糖菠萝',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '糯米粉',
          amount: { quantity: 75, unit: 'g' },
        },
        {
          name: '玫瑰糖浆',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 30, unit: 'g' },
          alternative: {
            name: '糖浆',
            amount: { quantity: 30, unit: 'g' },
          },
        },
        {
          name: '油',
          amount: { quantity: 20, unit: 'g' },
          note: '不到 2 大勺',
        },
        {
          name: '香油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '花椒粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '水',
          amount: { quantity: [20, 30], unit: 'g' },
          note: '1 到 2 大勺',
        },
      ],
    },
    {
      name: '蛋液',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '果仁不用预热烤箱，150°C 烤 12–15 分钟。她说等烤箱到温后再大约 3 分钟就要看颜色。放凉切碎。',
    '果仁、果脯、糯米粉、糖浆、油、香油、糖、盐、花椒粉和 20–30 克水拌成馅，抓匀后分 10 份。',
    '饼皮材料拌匀揉光，分成 10 份，包馅，压模。',
    '预热 205°C 烤 5 分钟，取出刷蛋黄水，开门散热。165°C 烤 5 分钟，再刷一次，165°C 再烤 5–10 分钟。',
    '放凉后密封回油 2–3 天。',
  ],
  tips: [
    '皮里的 75 克蜂蜜和馅里的 30 克蜂蜜是两份。',
    '花椒粉有 2 克，这是椒盐五仁，不是纯甜口。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=25LYcG0Pt38',
    title: '椒盐五仁月饼 Five-nut Mooncakes',
  },
};
