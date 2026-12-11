import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianYiZengGao: Recipe = {
  id: 'jian-yi-zeng-gao',
  name: '简易甑糕',
  category: '甜品',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '中等',
  summary: '糯米和红枣蒸的甑糕。',
  ingredientGroups: [
    {
      name: '糕',
      items: [
        {
          name: '糯米',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '红枣',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '蜜枣',
          amount: { quantity: 5, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 550, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '糯米泡好，和红枣、蜜枣、水一起蒸到软糯。',
    '水一次加准，避免锅底结锅巴。',
  ],
  tips: [
    '这是简易版，和另一条甑糕的用量不同。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=gq-vBqGlEmo',
    title: '甑糕（简易版）',
  },
};
