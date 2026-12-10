import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tianFuLuo: Recipe = {
  id: 'tian-fu-luo',
  name: '天妇罗',
  category: '家常菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '500 克明虾。面糊用 1 个蛋黄、1 块冰、125 克水和 60 克澄粉。蘸酱没有用量。',
  ingredientGroups: [
    {
      name: '虾',
      items: [
        {
          name: '明虾',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '香油',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '冰块',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '澄粉',
          amount: { quantity: 60, unit: 'g' },
          note: '蓬松量约半杯',
        },
        {
          name: '蔬菜油',
          amount: { quantity: 1, unit: '适量' },
          note: '炸',
        },
      ],
    },
    {
      name: '蘸酱',
      items: [
        {
          name: '天妇罗蘸酱',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '虾挑肠，抹 5 克香油。',
    '蛋黄、冰块和 125 克水打散，拌入 60 克澄粉，只要没有干粉，不要多搅。',
    '虾挂薄糊，下热油炸到外壳酥、虾刚熟。',
    '蘸酱她没有写配方。',
  ],
  tips: [
    '面糊要冷，所以放一块冰。',
    '澄粉代替低筋面粉，是她用来降低难度的做法。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_K-TR-obPVg',
    title: '天妇罗 Shrimp Tempura',
  },
};
