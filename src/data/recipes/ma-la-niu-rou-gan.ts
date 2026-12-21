import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maLaNiuRouGan: Recipe = {
  id: 'ma-la-niu-rou-gan',
  name: '麻辣牛肉干',
  category: '家常菜',
  servings: 4,
  totalMinutes: 60,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '500 克瘦牛肉。175°C 烤 45 分钟。没有防腐剂，室温四五天内吃完，否则冷藏。',
  ingredientGroups: [
    {
      name: '牛肉干',
      items: [
        {
          name: '牛肉',
          amount: { quantity: 500, unit: 'g' },
          note: '少筋，可带一点肥',
        },
        {
          name: '糖',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '花椒粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '油',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
  ],
  steps: [
    '牛肉切薄片，用糖、盐、五香粉、辣椒粉、花椒粉、生抽和 5 克油抓匀腌透。',
    '铺盘。175°C 烤 45 分钟，到干香。',
  ],
  tips: [
    '不用先煮。',
    '五香粉不到 1 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_yReBfDw2vU',
    title: '麻辣牛肉干',
  },
};
