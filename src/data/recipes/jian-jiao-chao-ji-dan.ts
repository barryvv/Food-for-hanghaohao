import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianJiaoChaoJiDan: Recipe = {
  id: 'jian-jiao-chao-ji-dan',
  name: '尖椒炒鸡蛋',
  category: '家常菜',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '尖椒、蘑菇和鸡蛋。',
  ingredientGroups: [
    {
      name: '炒',
      items: [
        {
          name: '尖椒',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '蘑菇',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋加盐炒散盛出。',
    '尖椒和蘑菇炒熟，倒回鸡蛋，撒香菜和葱。',
  ],
  tips: [
    '香菜和葱她写适量。油没有写克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=EYqCUta3N9o',
    title: '尖椒炒鸡蛋',
  },
};
