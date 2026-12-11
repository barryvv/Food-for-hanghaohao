import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuanNiuDu: Recipe = {
  id: 'shuan-niu-du',
  name: '涮牛肚',
  category: '家常菜',
  servings: 4,
  totalMinutes: 150,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛肚煮两小时，蘸芝麻酱。',
  ingredientGroups: [
    {
      name: '煮',
      items: [
        {
          name: '牛肚',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '切成两片',
        },
        {
          name: '干辣椒',
          amount: { quantity: [7, 8], unit: '个' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '八角',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '蘸',
      items: [
        {
          name: '蒜',
          amount: { quantity: [3, 4], unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '芝麻酱',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '牛肚和姜、辣椒、香叶、八角、花椒、小茴香、盐一起煮两个小时。',
    '芝麻酱用水调开，加蒜、香油和油泼辣子。盐适量。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=cAIWFG6CDlQ',
    title: '涮牛肚',
  },
};
