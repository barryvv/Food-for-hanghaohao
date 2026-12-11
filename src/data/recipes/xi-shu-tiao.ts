import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiShuTiao: Recipe = {
  id: 'xi-shu-tiao',
  name: '细薯条',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '细薯条一次炸很多。',
  ingredientGroups: [
    {
      name: '薯',
      items: [
        {
          name: '黑皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆切细条，不要切得太细。',
    '热油里一次下很多，先不要翻，炸到脆，撒盐。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=zq2RWPwbcaQ',
    title: '细薯条',
  },
};
