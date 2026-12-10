import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangPi: Recipe = {
  id: 'liang-pi',
  name: '凉皮',
  category: '凉菜',
  servings: 3,
  totalMinutes: 120,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '她标三人份，能做 8 到 9 张。面粉 600 克加水洗面筋。调料水分两次，250 克和 125 克。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 600, unit: 'g' },
          note: '4 杯',
        },
        {
          name: '水',
          amount: { quantity: 350, unit: 'g' },
          note: '1.5 杯，还可再调 1–2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 勺',
        },
      ],
    },
    {
      name: '调料水',
      items: [
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯，煮香料',
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '大蒜',
          amount: { quantity: 4, unit: '瓣' },
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '香油',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '醋',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、350 克水和 3 克盐揉 4 到 5 分钟，醒 1 小时。',
    '放在水里洗面筋，把淀粉浆滤出来，静置沉淀。',
    '倒掉上面的清水，把淀粉浆摊薄蒸熟，切成凉皮。面筋另煮。',
    '250 克水加八角和花椒煮出味，放凉，加蒜、8 克盐、香油、醋、糖和另外 125 克水。油泼辣子适量。',
  ],
  tips: [
    '和面的水可以再加 1 到 2 大勺，350 克是起点。',
    '调料里的两份水不要和成一次：一份煮香料，一份后来加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Ru8F4vesAUo',
    title: '凉皮 Liangpi',
  },
};
