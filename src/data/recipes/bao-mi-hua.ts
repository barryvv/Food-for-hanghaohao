import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const baoMiHua: Recipe = {
  id: 'bao-mi-hua',
  name: '爆米花',
  category: '甜品',
  servings: 2,
  totalMinutes: 10,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '黄油口味。',
  ingredientGroups: [
    {
      name: '爆',
      items: [
        {
          name: '玉米粒',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '黄油',
          amount: { quantity: 1, unit: '大勺' },
          note: '有盐',
        },
      ],
    },
  ],
  steps: [
    '油热后下玉米粒，盖上摇到爆完。',
    '加盐和黄油拌匀。',
  ],
  tips: [
    '想做焦糖就在爆之前放白糖。椒盐、麻辣、五香她只提了口味，没有另写用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Y4EO2IjTYgE',
    title: '爆米花',
  },
};
