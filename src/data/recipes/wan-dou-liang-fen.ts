import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const wanDouLiangFen: Recipe = {
  id: 'wan-dou-liang-fen',
  name: '豌豆凉粉',
  category: '凉菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '去皮豌豆煮成凉粉。',
  ingredientGroups: [
    {
      name: '粉',
      items: [
        {
          name: '去皮豌豆',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 900, unit: 'ml' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '可以不加',
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '瓣' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 0.5, unit: '大勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '豌豆和水煮到能打碎，过滤，加碱和盐，冷藏到凝固。',
    '切块，浇调好的汁。',
  ],
  tips: [
    '碱可以不加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=2EzQiuPmbGg',
    title: '豌豆凉粉',
  },
};
