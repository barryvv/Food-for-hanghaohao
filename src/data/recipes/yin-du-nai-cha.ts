import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yinDuNaiCha: Recipe = {
  id: 'yin-du-nai-cha',
  name: '印度奶茶',
  category: '甜品',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两杯。水 250 克，豆蔻 3 个，小茴香 3 克，茶叶 6 克，牛奶 500 克。糖 12 到 24 克。',
  ingredientGroups: [
    {
      name: '奶茶',
      items: [
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '豆蔻',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '小茴香',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '茶叶',
          amount: { quantity: 6, unit: 'g' },
          note: '2 小勺，或 2 个茶包',
        },
        {
          name: '全脂牛奶',
          amount: { quantity: 500, unit: 'g' },
          note: '2 杯',
        },
        {
          name: '糖',
          amount: { quantity: [12, 24], unit: 'g' },
          note: '1 到 2 大勺',
        },
      ],
    },
  ],
  steps: [
    '水里放豆蔻、小茴香和茶叶，烧开再煮 2 到 3 分钟。',
    '倒入牛奶，再次烧开，小火 1 到 2 分钟。',
    '关火后加糖。',
  ],
  tips: [
    '豆蔻是这杯茶的主香。',
    '糖按甜度在 12 到 24 克之间。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=d26wxvsphOI',
    title: '印度奶茶',
  },
};
