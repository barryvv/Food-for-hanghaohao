import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maTuan: Recipe = {
  id: 'ma-tuan',
  name: '麻团',
  category: '甜品',
  servings: 8,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十六个麻团。糯米粉分两次加，第二次看面团，揉到不粘手再停。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '糯米粉',
          amount: { quantity: 100, unit: 'g' },
          note: '第一次，小一杯左右',
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '糖',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '糯米粉',
          amount: { quantity: 20, unit: 'g' },
          note: '第二次。面团还粘手就再加一点',
        },
        {
          name: '油',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
    {
      name: '外皮',
      items: [
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '100 克糯米粉、糖和 2 克油用 125 克水和成团。',
    '再加 20 克糯米粉。还粘手就继续加干粉，直到不粘手、能捏圆。',
    '分成 16 份，搓圆，滚上芝麻。',
    '温油下锅，小火炸到芝麻金黄、团子鼓起来，捞出。',
  ],
  tips: [
    '第二次的干粉是调整量。她说可以多加，以不粘手为准，不要死守 20 克。',
    '油只有 2 克，是和进面里的，不是炸锅里的油。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uAnXO0_ica0',
    title: '麻团 /煎堆 不开裂 不回缩的小技巧 Sesame Balls',
  },
};
