import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouCanBing: Recipe = {
  id: 'shou-can-bing',
  name: '手残饼',
  category: '面食',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '发面葱油饼，手法很少。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '温水',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '大勺' },
          note: '花',
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、温水和酵母揉成团，发到松。',
    '擀开抹油、葱花和盐，卷起按扁，沾芝麻，烙熟。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=VEKqNbCFg6E',
    title: '手残饼',
  },
};
