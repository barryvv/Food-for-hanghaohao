import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const huaYuanMianBao: Recipe = {
  id: 'hua-yuan-mian-bao',
  name: '花园面包',
  category: '烘焙',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '面上铺洋葱和甜椒。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '酵母',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 280, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 25, unit: 'g' },
        },
      ],
    },
    {
      name: '菜',
      items: [
        {
          name: '红洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '甜椒',
          amount: { quantity: [2, 3], unit: '个' },
        },
        {
          name: '青椒',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '小西红柿',
          amount: { quantity: 10, unit: '个' },
          note: '左右',
        },
        {
          name: '蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '百里香',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '橄榄油',
          amount: { quantity: [2, 3], unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母、水、面粉、盐、糖和黄油揉成团，发好。',
    '面上铺洋葱、甜椒、青椒和小西红柿。',
    '190 度先烤 15 分钟，再放蒜和百里香，继续 8 到 10 分钟。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=z5pZfpnicLA',
    title: '花园面包',
  },
};
