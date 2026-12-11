import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const danJuan: Recipe = {
  id: 'dan-juan',
  name: '蛋卷',
  category: '甜品',
  servings: 8,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两个平底锅也能卷。',
  ingredientGroups: [
    {
      name: '糊',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '重奶油',
          amount: { quantity: 25, unit: 'g' },
          note: '35%',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '杏仁粉',
          amount: { quantity: 20, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '黄油、糖和奶油打匀，加鸡蛋、面粉和杏仁粉。',
    '平底锅摊薄片，趁热卷成筒。',
  ],
  tips: [
    '她写的是低筋面粉。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YBFmYnLx8AI',
    title: '蛋卷',
  },
};
