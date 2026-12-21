import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiSiLiangMian: Recipe = {
  id: 'ji-si-liang-mian',
  name: '鸡丝凉面',
  category: '面食',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '细意大利面一把，鸡胸两块。芝麻酱 2 大勺，醋 1 小勺，辣椒油 1 大勺。盐适量。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '细意大利面',
          amount: { quantity: 1, unit: '把' },
        },
        {
          name: '鸡胸肉',
          amount: { quantity: 2, unit: '块' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '适量' },
          note: '煮鸡',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
          note: '煮鸡',
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '适量' },
          note: '煮鸡',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '煮鸡',
        },
      ],
    },
    {
      name: '拌',
      items: [
        {
          name: '黄瓜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '芝麻酱',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡胸加姜、葱、八角和盐煮熟，撕丝。姜葱八角和盐她没写多少。',
    '细面煮熟过凉。',
    '芝麻酱用 1 小勺醋和 1 大勺辣椒油调开，盐适量。',
    '拌面，铺鸡丝、黄瓜和葱。',
  ],
  tips: [
    '煮鸡的调料没有克数。',
    '芝麻酱、醋、辣椒油是有数的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=bXwnpKCiGM8',
    title: '鸡丝凉面',
  },
};
