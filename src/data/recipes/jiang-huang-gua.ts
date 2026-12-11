import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangHuangGua: Recipe = {
  id: 'jiang-huang-gua',
  name: '酱黄瓜',
  category: '凉菜',
  servings: 8,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '生抽、陈醋和糖泡黄瓜。',
  ingredientGroups: [
    {
      name: '酱',
      items: [
        {
          name: '黄瓜',
          amount: { quantity: 1, unit: 'kg' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1.5, unit: '杯' },
        },
        {
          name: '陈醋',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '花椒',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '青椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '红椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '黄瓜拍开或切条，用盐抓一下。',
    '生抽、醋、糖、花椒、八角和水煮开晾凉，泡上黄瓜和青红椒。',
  ],
  tips: [
    '黄瓜 1 公斤写在英文用量里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=nI4ty78PuJ0',
    title: '酱黄瓜',
  },
};
