import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaSuanCai: Recipe = {
  id: 'zha-suan-cai',
  name: '炸酸菜',
  category: '家常菜',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '酸菜叶子若干。面糊按中文：面粉和水都是 1/3 杯。油温 180°C。英文把水写成半杯，跟中文。',
  ingredientGroups: [
    {
      name: '酸菜',
      items: [
        {
          name: '酸白菜',
          amount: { quantity: 1, unit: '适量' },
          note: '叶子若干',
        },
      ],
    },
    {
      name: '糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 0.33, unit: '杯' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '熟芝麻',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.33, unit: '杯' },
        },
        {
          name: '干面粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酸菜叶挤干。',
    '面粉、小苏打、盐、芝麻和 1/3 杯水调成糊。',
    '先裹糊，再滚半杯干面粉。180°C 炸到酥。',
  ],
  tips: [
    '酸菜没有克数。',
    '水用中文的 1/3 杯。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=a8F8Wg6Oc9g',
    title: '炸酸菜',
  },
};
