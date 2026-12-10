import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fenZhengNiuRou: Recipe = {
  id: 'fen-zheng-niu-rou',
  name: '粉蒸牛肉',
  category: '家常菜',
  servings: 4,
  totalMinutes: 80,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '500 克牛里脊。先用小苏打，再腌，再裹炒过的米，加水 100 到 120 克，最后浇 2 大勺油。',
  ingredientGroups: [
    {
      name: '肉',
      items: [
        {
          name: '牛里脊',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '豆腐乳',
          amount: { quantity: 2, unit: '块' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '红糖',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1.5, unit: '大勺' },
        },
      ],
    },
    {
      name: '粉',
      items: [
        {
          name: '大米',
          amount: { quantity: 0.33, unit: '杯' },
        },
        {
          name: '糯米',
          amount: { quantity: 0.33, unit: '杯' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '小块' },
        },
        {
          name: '丁香',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: [100, 120], unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '蒜油',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 7, unit: '瓣' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 0.33, unit: '杯' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '牛肉切片，用小苏打抓一会儿，再加豆瓣酱、腐乳、姜、糖、粉和两种酱油腌上。',
    '大米和糯米同香料炒香，碾碎，裹在肉上。加 100 到 120 克水，表面浇 2 大勺油。',
    '蒸到粉熟、肉软。',
    '蒜、辣椒粉、芝麻、盐和花椒粉用 1/3 杯热油泼上，再加 1 大勺香油，浇在肉上。',
  ],
  tips: [
    '顺序是嫩肉、腌、上粉、加水、封油。',
    '两种米都是 1/3 杯，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=5Q4HACvSNQI',
    title: '粉蒸牛肉',
  },
};
