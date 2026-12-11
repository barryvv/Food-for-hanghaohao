import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiAnLaNiuRou: Recipe = {
  id: 'xi-an-la-niu-rou',
  name: '西安腊牛肉',
  category: '凉菜',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.5 公斤牛腱。腌用 2 汤勺海盐和 1 汤勺美极。煮的时候小茴香是 1/4 杯。火要小。',
  ingredientGroups: [
    {
      name: '腌',
      items: [
        {
          name: '牛腱',
          amount: { quantity: 1500, unit: 'g' },
        },
        {
          name: '海盐',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '美极鲜酱油',
          amount: { quantity: 1, unit: '汤勺' },
        },
      ],
    },
    {
      name: '煮',
      items: [
        {
          name: '花椒',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '草果',
          amount: { quantity: [2, 3], unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '八角',
          amount: { quantity: [2, 3], unit: '个' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '汤勺' },
        },
      ],
    },
    {
      name: '蘸',
      items: [
        {
          name: '醋',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '酱油',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '水',
          amount: { quantity: [2, 3], unit: '汤勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '花生碎',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '芝麻碎',
          amount: { quantity: 1, unit: '茶勺' },
        },
      ],
    },
  ],
  steps: [
    '牛腱用海盐和美极抓匀腌。',
    '冷水加香料和 1 汤勺盐，小火煮到熟透但外面不烂。',
    '放凉切片，蘸酱油醋水。',
  ],
  tips: [
    '她强调火小，气泡不要翻滚肉。',
    '没有加色素。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ltN4CKKwB1g',
    title: '西安腊牛肉',
  },
};
