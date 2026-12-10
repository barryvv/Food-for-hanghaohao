import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhengJiDanGeng: Recipe = {
  id: 'zheng-ji-dan-geng',
  name: '蒸鸡蛋羹',
  category: '汤羹',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个大鸡蛋对一杯肉汤。没有汤就用同样多的水再加 1 克盐。开水上锅，小火 6 分钟，焖 5 分钟。',
  ingredientGroups: [
    {
      name: '蛋液',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
          note: '大鸡蛋',
        },
        {
          name: '鸡汤',
          amount: { quantity: 1, unit: '杯' },
          note: '或其他肉汤。没有就用等量水，再加 1 克盐',
        },
      ],
    },
  ],
  steps: [
    '鸡蛋打散，倒入一杯肉汤，搅匀，过筛去掉气泡和系带。',
    '盖上盘子或用保鲜膜扎几个小孔。',
    '锅里水烧开后放上去，小火蒸 6 分钟。关火焖 5 分钟再开盖。',
  ],
  tips: [
    '没有肉汤时，水和汤等量，另外只加 1 克盐。不要再加一勺盐。',
    '时间是 6 分钟加焖 5 分钟。蒸太久会出蜂窝。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_S9XLtKDx3g',
    title: '蒸鸡蛋羹 Savory Egg Custard  用科学的方法蒸出完美的蛋羹',
  },
};
