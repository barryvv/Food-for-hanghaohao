import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const quanMaiTuSi: Recipe = {
  id: 'quan-mai-tu-si',
  name: '全麦吐司',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一半全麦。全麦粉和高筋粉各 250 克。开水 80 克烫全麦，室温水 240 克。175°C 烤 30 到 35 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '全麦面粉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '开水',
          amount: { quantity: 80, unit: 'g' },
          note: '1/3 杯，烫全麦',
        },
        {
          name: '室温水',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '高筋面粉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 40, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '80 克开水烫全麦粉，最好泡过夜，让麸皮吃水。',
    '再加室温水、酵母、糖、盐、高筋粉，揉匀后揉进黄油。',
    '发酵，放进模具再发。',
    '预热 175°C 烤 30 到 35 分钟。',
  ],
  tips: [
    '这是 50% 全麦，和之前那条全麦果仁面包不是同一份。',
    '盐是半小勺，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=C_ieBg4xZOk',
    title: '全麦吐司 50% 全麦',
  },
};
