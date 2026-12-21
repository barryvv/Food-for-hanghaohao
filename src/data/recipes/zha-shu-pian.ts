import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaShuPian: Recipe = {
  id: 'zha-shu-pian',
  name: '炸薯片',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个黑皮土豆。油和盐她没有写用量。',
  ingredientGroups: [
    {
      name: '薯片',
      items: [
        {
          name: '黑皮土豆',
          amount: { quantity: 2, unit: '个' },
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
    '土豆切成薄片，泡水去掉表面淀粉，沥干擦干。',
    '下热油炸到脆、上色。',
    '捞出撒盐。油和盐都没有克数。',
  ],
  tips: [
    '她点名黑皮土豆，英文是 Russet。',
    '油要够没过薯片，但没有写毫升。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=REul5ZIAW4g',
    title: '炸薯片',
  },
};
