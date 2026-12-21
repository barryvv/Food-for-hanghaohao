import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuGuTang: Recipe = {
  id: 'niu-gu-tang',
  name: '牛骨汤',
  category: '汤羹',
  servings: 6,
  totalMinutes: 180,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '花椒和小茴香炖牛骨。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '牛骨',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写斤两',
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
          name: '盐',
          amount: { quantity: 2, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '牛骨冷水下锅，加花椒和小茴香。',
    '高压锅一共炖三个小时。骨头大的话中途掰开再煮。',
    '盐按 2 小勺。',
  ],
  tips: [
    '骨头没有写重量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=nE64TeKLauI',
    title: '牛骨汤',
  },
};
