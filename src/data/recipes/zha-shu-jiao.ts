import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaShuJiao: Recipe = {
  id: 'zha-shu-jiao',
  name: '炸薯角',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '薯角裹淀粉水再炸。',
  ingredientGroups: [
    {
      name: '薯',
      items: [
        {
          name: '土豆',
          amount: { quantity: 2, unit: '个' },
          note: '黑皮或黄皮',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '或小苏打',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆切角，热水里快速煮一下。',
    '淀粉、水和碱调成糊，裹在薯角上。',
    '热油炸脆，撒盐和辣椒粉。',
  ],
  tips: [
    '盐和辣椒粉她没有写克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=DLJqFbCvOFg',
    title: '炸薯角',
  },
};
