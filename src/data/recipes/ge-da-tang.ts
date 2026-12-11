import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const geDaTang: Recipe = {
  id: 'ge-da-tang',
  name: '疙瘩汤',
  category: '汤羹',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '鸡腿肉和花菇的面疙瘩汤。',
  ingredientGroups: [
    {
      name: '疙瘩',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 65, unit: 'g' },
        },
      ],
    },
    {
      name: '汤',
      items: [
        {
          name: '鸡腿肉碎',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '花菇',
          amount: { quantity: 7, unit: '个' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '面粉加盐和水搓成小疙瘩。',
    '肉碎用生抽、盐和淀粉抓匀，和花菇煮开。',
    '疙瘩下锅，淋鸡蛋。',
  ],
  tips: [
    '汤的水量她没写，按能没过食材来加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=mDmpQs2_k5E',
    title: '疙瘩汤',
  },
};
