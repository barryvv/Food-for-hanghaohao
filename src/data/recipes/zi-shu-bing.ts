import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ziShuBing: Recipe = {
  id: 'zi-shu-bing',
  name: '紫薯饼',
  category: '主食',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个紫薯，中筋面粉 1 杯，她说面粉可以再调。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '紫薯',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 1, unit: '杯' },
          note: '量可以再调',
        },
      ],
    },
  ],
  steps: [
    '紫薯蒸熟压成泥。',
    '拌入大约 1 杯面粉，到能成团。',
    '分成小饼，煎或烙熟。',
  ],
  tips: [
    '面粉没有克数，而且她允许再调。',
    '没有盐和糖。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=se6rv_WY3zE',
    title: '紫薯饼',
  },
};
