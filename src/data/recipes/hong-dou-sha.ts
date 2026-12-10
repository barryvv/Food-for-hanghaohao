import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongDouSha: Recipe = {
  id: 'hong-dou-sha',
  name: '红豆沙',
  category: '甜品',
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '简单',
  summary: '大约 1 公斤豆沙。红豆 500 克，水 1500 克煮烂，糖分两次加。',
  ingredientGroups: [
    {
      name: '豆沙',
      items: [
        {
          name: '红豆',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 1500, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '红糖',
          amount: { quantity: 75, unit: 'g' },
          note: '1/3 杯，白糖也可以',
        },
        {
          name: '麦芽糖',
          amount: { quantity: 80, unit: 'g' },
          note: '1/4 杯，可用蜂蜜代替',
        },
        {
          name: '糖',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺，调整甜度，可以再多',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
  ],
  steps: [
    '红豆洗净，加 1500 克水煮到能碾碎。',
    '沥掉多余的水，加 12 克油、75 克红糖、80 克麦芽糖和 1 克盐，小火翻炒。',
    '尝甜度，再用最多从 24 克开始的糖补甜，炒到成团、不粘锅。',
  ],
  tips: [
    '24 克糖是调整量，她说可以再多。先炒进 75 克再尝。',
    '麦芽糖可以换成蜂蜜，都是 80 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=mg1XeWsfHoQ',
    title: '红豆沙 Red Bean Paste',
  },
};
