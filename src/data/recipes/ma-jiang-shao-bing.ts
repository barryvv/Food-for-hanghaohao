import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maJiangShaoBing: Recipe = {
  id: 'ma-jiang-shao-bing',
  name: '麻酱烧饼',
  category: '面食',
  servings: 6,
  totalMinutes: 80,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '芝麻酱和花生酱卷在发面里。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
          note: '饺子粉或 pizza 粉',
        },
        {
          name: '水',
          amount: { quantity: 180, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '酱',
      items: [
        {
          name: '芝麻酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '花生酱',
          amount: { quantity: 4, unit: '大勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉、水、酵母和泡打粉揉成团，发到松。',
    '芝麻酱、花生酱、五香粉、盐、蜂蜜和水调成酱。',
    '面片抹酱，卷起再拉再卷，表面沾芝麻，烤熟。',
  ],
  tips: [
    '她说面筋别太紧。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=8P5TlolEPL0',
    title: '麻酱烧饼',
  },
};
