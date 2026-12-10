import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liuYeBao: Recipe = {
  id: 'liu-ye-bao',
  name: '柳叶包',
  category: '面食',
  servings: 4,
  totalMinutes: 120,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十六个一次发酵的包子。洋葱牛肉馅，皮是 300 克面粉加 180 克水和 1 小勺泡打粉。',
  ingredientGroups: [
    {
      name: '馅',
      items: [
        {
          name: '黄洋葱',
          amount: { quantity: 3, unit: '个' },
          note: '小的',
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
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
          name: '生姜',
          amount: { quantity: 1, unit: '小勺' },
          note: '泥',
        },
        {
          name: '生抽',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '牛肉碎',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 10, unit: '根' },
        },
      ],
    },
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '室温水',
          amount: { quantity: 180, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '洋葱切碎，用 2 大勺油炒软，放凉。和牛肉、葱、姜和调味拌成馅。',
    '面粉、泡打粉、酵母和 180 克水和成团，一次发酵到变大。',
    '分成 16 份，擀开，包成柳叶形。',
    '醒一会儿，水开后蒸熟。',
  ],
  tips: [
    '泡打粉和酵母都放。这是一次发酵，不用二次醒发那套。',
    '葱是 10 根，不是点缀。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=qB7gPOgmLbc',
    title: '柳叶包 Leaf-shaped Buns',
  },
};
