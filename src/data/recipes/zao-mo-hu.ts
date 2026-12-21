import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zaoMoHu: Recipe = {
  id: 'zao-mo-hu',
  name: '枣沫糊',
  category: '甜品',
  servings: 6,
  totalMinutes: 30,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '红枣煮成枣泥，再冲开。',
  ingredientGroups: [
    {
      name: '枣泥',
      items: [
        {
          name: '红枣',
          amount: { quantity: 454, unit: 'g' },
        },
        {
          name: '热水',
          amount: { quantity: 250, unit: 'g' },
          note: '第一次',
        },
        {
          name: '热水',
          amount: { quantity: 125, unit: 'g' },
          note: '第二次',
        },
      ],
    },
  ],
  steps: [
    '红枣分两次加热水，煮软打碎成泥。',
    '喝的时候枣泥和热水按 1:1 或 1:2 冲开。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=UmPB-oUVFvg',
    title: '枣沫糊',
  },
};
