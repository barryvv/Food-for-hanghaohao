import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yangPai: Recipe = {
  id: 'yang-pai',
  name: '烤羊排',
  category: '家常菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '中等',
  summary: '羊排用苏打盐水泡过再烤。',
  ingredientGroups: [
    {
      name: '排',
      items: [
        {
          name: '羊排',
          amount: { quantity: 1.3, unit: 'kg' },
        },
        {
          name: '水',
          amount: { quantity: [800, 1000], unit: 'ml' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '苏打',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '羊排在苏打盐水里泡过，沥干再烤。',
  ],
  tips: [
    '这是另一条烤羊排，简介里有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=f2Qjny3N_zY',
    title: '烤羊排',
  },
};
