import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maiFan: Recipe = {
  id: 'mai-fan',
  name: '麦饭',
  category: '主食',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '油麦菜拌面粉，蒸成饭。',
  ingredientGroups: [
    {
      name: '饭',
      items: [
        {
          name: '油麦菜',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 40, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '油麦菜切碎，拌面粉、盐和油。',
    '葱蒜炒香，菜上锅蒸熟。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uEs5orpQ9QU',
    title: '麦饭',
  },
};
