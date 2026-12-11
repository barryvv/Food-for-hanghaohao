import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tangXinJiDan: Recipe = {
  id: 'tang-xin-ji-dan',
  name: '溏心卤蛋',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四个鸡蛋。卤水是 2 杯水，加香叶、八角、桂皮和各一茶勺的糖、酱油。',
  ingredientGroups: [
    {
      name: '卤蛋',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '香叶',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋煮到刚熟，剥壳或轻磕。',
    '2 杯水加香料、糖、酱油和盐烧开。',
    '蛋放进去卤到入味。蛋黄要溏，煮蛋的时间要比全熟短。',
  ],
  tips: [
    '花椒她写 1/2 茶勺。',
    '糖可以是冰糖或白糖。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=3SGu2_cJIgc',
    title: '溏心鸡蛋',
  },
};
