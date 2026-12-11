import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fengMiLiangZong: Recipe = {
  id: 'feng-mi-liang-zong',
  name: '蜂蜜凉粽',
  category: '甜品',
  servings: 8,
  totalMinutes: 80,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '白粽，蘸蜂蜜。',
  ingredientGroups: [
    {
      name: '粽',
      items: [
        {
          name: '糯米',
          amount: { quantity: 1, unit: 'kg' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '粽叶',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '糯米泡好，包成粽子蒸熟，放凉。',
    '吃的时候蘸蜂蜜。',
  ],
  tips: [
    '蜂蜜和粽叶她没有写具体量。糯米写在英文用量里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Hbsd4S7G7xI',
    title: '蜂蜜凉粽子',
  },
};
