import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const lvDouGao: Recipe = {
  id: 'lv-dou-gao',
  name: '绿豆糕',
  category: '甜品',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 25 块。去皮绿豆先泡再蒸，蒸熟后打碎，和黄油、蜂蜜炒成团。红豆沙夹心没有用量。',
  ingredientGroups: [
    {
      name: '糕体',
      items: [
        {
          name: '去皮绿豆',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '黄油',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '红豆沙',
          amount: { quantity: 1, unit: '适量' },
          note: '做夹心时用',
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '绿豆泡软，蒸到能碾碎，再打碎。',
    '加黄油和蜂蜜，小火炒到成团、不粘。',
    '压进模具。想夹心就包一点红豆沙，她没有写克数。',
    '放凉后切成大约 25 块。',
  ],
  tips: [
    '她比较过水煮、干粉和先蒸后打。这条用的是先泡、再蒸、后打碎。',
    '红豆沙标成适量，没有就不夹。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Whexul2Zc4c',
    title: '绿豆糕',
  },
};
