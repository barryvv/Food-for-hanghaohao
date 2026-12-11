import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jieCaiChaoHuangDou: Recipe = {
  id: 'jie-cai-chao-huang-dou',
  name: '芥菜炒黄豆',
  category: '家常菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '芥菜先用盐和小茴香腌一下。',
  ingredientGroups: [
    {
      name: '菜',
      items: [
        {
          name: '小芥菜',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '小茴香',
          amount: { quantity: 8, unit: 'g' },
        },
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '干黄豆',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '泡黄豆',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '煮黄豆',
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 5, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '芥菜用 20 克盐、小茴香和花椒腌过，去掉苦味。',
    '黄豆用 2 克盐泡，再用 4 克盐和八角煮熟。',
    '油炒葱和干辣椒，下芥菜和黄豆。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=lJBecnsQ0vo',
    title: '芥菜炒黄豆',
  },
};
