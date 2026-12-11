import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiuQiuMianBao: Recipe = {
  id: 'xiu-qiu-mian-bao',
  name: '绣球面包',
  category: '烘焙',
  servings: 8,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一个绣球。水只有 115 克，油脂和蛋多。190°C 烤 25 到 30 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '水',
          amount: { quantity: 115, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 8, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '糖',
          amount: { quantity: 29, unit: 'g' },
          note: '2 大勺加 1.5 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 6, unit: 'g' },
          note: '3/4 小勺',
        },
        {
          name: '油',
          amount: { quantity: 27, unit: 'g' },
          note: '2 大勺加 1 小勺',
        },
        {
          name: '高筋面粉',
          amount: { quantity: 360, unit: 'g' },
          alternative: {
            name: '中筋面粉',
            amount: { quantity: 360, unit: 'g' },
          },
        },
      ],
    },
    {
      name: '蛋液',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，加入鸡蛋、一个蛋黄、糖、盐、油和面粉，揉匀发酵。',
    '编成绣球，再醒到膨大。刷上蛋黄和 15 克水。',
    '预热 190°C 烤 25 到 30 分钟。',
  ],
  tips: [
    '面团里的蛋黄和刷面的蛋黄是两个。',
    '水少、油和糖多，是她说的传统辫子面包面团。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=RzgBmrh4yFo',
    title: '绣球面包 Challah Bread',
  },
};
