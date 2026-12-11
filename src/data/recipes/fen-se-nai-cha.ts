import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fenSeNaiCha: Recipe = {
  id: 'fen-se-nai-cha',
  name: '粉色奶茶',
  category: '甜品',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '绿茶加小苏打变成粉红色。',
  ingredientGroups: [
    {
      name: '茶底',
      items: [
        {
          name: '水',
          amount: { quantity: 3, unit: '杯' },
        },
        {
          name: '绿茶',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '绿豆蔻',
          amount: { quantity: [6, 8], unit: '个' },
          note: '敲碎',
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '冰水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '一杯奶茶',
      items: [
        {
          name: '牛奶',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '奶油',
          amount: { quantity: 1, unit: '大勺' },
          note: '10%',
        },
        {
          name: '糖',
          amount: { quantity: [1, 2], unit: '小勺' },
        },
        {
          name: '茶底',
          amount: { quantity: [1, 2], unit: '大勺' },
        },
        {
          name: '开心果',
          amount: { quantity: 1, unit: '适量' },
          note: '或杏仁',
        },
      ],
    },
  ],
  steps: [
    '水、绿茶、豆蔻和八角煮开，加小苏打，再冲一杯冰水，茶会变粉。',
    '牛奶加热，加奶油、糖和 1 到 2 大勺茶底。',
  ],
  tips: [
    '茶底一次做多，奶茶里只加一两勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=EPUsPZTHEYo',
    title: '粉色奶茶',
  },
};
