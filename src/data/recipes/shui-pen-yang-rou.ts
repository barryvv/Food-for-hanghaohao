import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuiPenYangRou: Recipe = {
  id: 'shui-pen-yang-rou',
  name: '水盆羊肉',
  category: '汤羹',
  servings: 4,
  totalMinutes: 120,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '600 克羊肉炖汤，配两小包粉丝。盐、白胡椒、香菜和蒜苗她写适量。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '羊肉',
          amount: { quantity: 600, unit: 'g' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '大块',
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '草果',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '粉丝',
          amount: { quantity: 2, unit: '小包' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蒜苗',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '羊肉冷水下锅，加洋葱、姜、桂皮、草果、花椒和小茴香，烧开撇沫。',
    '小火炖到肉软。盐和白胡椒出锅前尝着加。',
    '粉丝泡软，下进汤里。撒香菜和蒜苗。',
  ],
  tips: [
    '粉丝是两小包，没有克数。',
    '盐她明确写适量，不要照别的羊肉菜去加 18 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OFPh8FynvjQ',
    title: '水盆羊肉',
  },
};
