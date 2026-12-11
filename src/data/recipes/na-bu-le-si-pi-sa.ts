import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const naBuLeSiPiSa: Recipe = {
  id: 'na-bu-le-si-pi-sa',
  name: '那不勒斯披萨',
  category: '主食',
  servings: 4,
  totalMinutes: 1500,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '四个。第一天 400 克面粉和 400 克水，第二天再加 200 克面粉和 15 克盐。配料没有用量。家庭烤箱她用石头和烤炙，大约两分半熟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '第一天，披萨粉也可以',
        },
        {
          name: '水',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '高筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '第二天再加',
        },
        {
          name: '盐',
          amount: { quantity: 15, unit: 'g' },
          note: '第二天',
        },
      ],
    },
    {
      name: '配料',
      items: [
        {
          name: '意大利西红柿',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '马苏里拉奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '罗勒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '帕玛森奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '第一天：400 克面粉、400 克水和 1/4 小勺酵母混匀，冷藏过夜。',
    '第二天加入 200 克面粉和 15 克盐，揉开，分成 4 份再发酵。',
    '铺薄薄的西红柿、奶酪和罗勒。配料她没写克数。',
    '石头放在烤箱上层，开烤炙，大约 2 分半烤熟。',
  ],
  tips: [
    '水面第一天是 100%。',
    '盐要第二天再加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=hioOf9GjZWg',
    title: '那不勒斯披萨',
  },
};
