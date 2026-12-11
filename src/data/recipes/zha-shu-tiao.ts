import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaShuTiao: Recipe = {
  id: 'zha-shu-tiao',
  name: '炸薯条',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个土豆，黄皮或黑皮。油和盐没有用量。',
  ingredientGroups: [
    {
      name: '薯条',
      items: [
        {
          name: '土豆',
          amount: { quantity: 2, unit: '个' },
          note: '黄皮或黑皮',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆切条，泡掉表面淀粉，擦干。',
    '下热油炸到外脆。',
    '捞出撒盐。',
  ],
  tips: [
    '和炸薯片是两条视频。这条是条，那条是片。',
    '油和盐她都没写多少。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=MBxR1iQnKvY',
    title: '炸薯条',
  },
};
