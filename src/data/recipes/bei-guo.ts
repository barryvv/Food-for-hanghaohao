import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const beiGuo: Recipe = {
  id: 'bei-guo',
  name: '贝果',
  category: '烘焙',
  servings: 8,
  totalMinutes: 240,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '八个。面粉分两次，180 克先发酵 3 小时，再加 270 克。煮的时候每面 20 到 30 秒，230°C 先烤 5 分钟，翻面再烤 12 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '面粉',
          amount: { quantity: 180, unit: 'g' },
          note: '第一次，未漂白中筋或高筋，1 又 1/4 杯',
        },
        {
          name: '面粉',
          amount: { quantity: 270, unit: 'g' },
          note: '第二次，1 又 3/4 杯加 2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '大麦麦芽糖浆',
          amount: { quantity: 30, unit: 'g' },
          note: '1 大勺多一点',
        },
      ],
    },
    {
      name: '煮',
      items: [
        {
          name: '开水',
          amount: { quantity: 1500, unit: 'g' },
          note: '1.5 公斤',
        },
        {
          name: '小苏打',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '大麦麦芽糖浆',
          amount: { quantity: 10, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
    {
      name: '蘸料',
      items: [
        {
          name: '白芝麻',
          amount: { quantity: 8, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '罂粟籽',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 大勺',
        },
        {
          name: '干蒜粒',
          amount: { quantity: 5, unit: 'g' },
          note: '1/2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
  ],
  steps: [
    '250 克水、酵母和第一次的 180 克面粉混合，室温发酵 3 小时。',
    '加入第二次面粉、4 克盐和 30 克麦芽糖浆，揉 5 分钟，醒 15 分钟。整成 8 个圈，再发酵 20 分钟。',
    '1.5 公斤开水加 15 克小苏打和 10 克麦芽糖浆。贝果每面煮 20 到 30 秒，沾芝麻、罂粟籽、蒜粒和盐。',
    '预热 230°C 烤 5 分钟，翻面再烤 12 分钟。',
  ],
  tips: [
    '两次面粉不要一次倒完。',
    '她说还可以加干洋葱、黑芝麻，但没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Tgupe9HrEtA',
    title: '贝果 Bagels',
  },
};
