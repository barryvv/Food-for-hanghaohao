import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tangCuQieZi: Recipe = {
  id: 'tang-cu-qie-zi',
  name: '糖醋茄子',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '脆糊炸茄子，再浇糖醋。',
  ingredientGroups: [
    {
      name: '茄',
      items: [
        {
          name: '小茄子',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '脆糊',
      items: [
        {
          name: '面粉',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '苏打粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 60, unit: 'g' },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '白醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '陈醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '小勺' },
          note: '末',
        },
      ],
    },
  ],
  steps: [
    '茄子切条用盐抓一下。',
    '面粉、淀粉、泡打粉、苏打和水调成糊，裹茄子炸脆。',
    '白醋、生抽、陈醋、糖、淀粉、老抽和水调成汁，加油、辣椒粉和蒜炒开，浇在茄子上。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=DyWd8E3hnvc',
    title: '糖醋茄子',
  },
};
