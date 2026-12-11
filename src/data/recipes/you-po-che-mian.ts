import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const youPoCheMian: Recipe = {
  id: 'you-po-che-mian',
  name: '油泼扯面',
  category: '面食',
  servings: 3,
  totalMinutes: 80,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '家庭扯面，醒透再扯。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 3, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
          note: '室温，再加 2 到 3 大勺',
        },
      ],
    },
  ],
  steps: [
    '面粉加水揉匀，盖上醒到能扯开。',
    '扯成宽面，煮熟后泼油辣子。',
  ],
  tips: [
    '她写室温水一杯，再视情况加 2 到 3 大勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=khOYeire4k8',
    title: '油泼扯面',
  },
};
