import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maHua: Recipe = {
  id: 'ma-hua',
  name: '麻花',
  category: '面食',
  servings: 6,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '花椒面的麻花。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '茶勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '茶勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
          note: '大鸡蛋',
        },
        {
          name: '水',
          amount: { quantity: 100, unit: 'ml' },
          note: '室温，大约 1/4 到 1/3 杯',
        },
      ],
    },
  ],
  steps: [
    '面粉和油、盐、花椒粉、鸡蛋、水揉成硬面团。',
    '搓条，拧成麻花，炸到金黄。',
  ],
  tips: [
    '水她写在 1/4 杯到 1/3 杯之间，按 100 毫升。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=qsbJrkgRq4U',
    title: '麻花',
  },
};
