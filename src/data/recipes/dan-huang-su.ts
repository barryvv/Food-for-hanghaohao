import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const danHuangSu: Recipe = {
  id: 'dan-huang-su',
  name: '蛋黄酥',
  category: '烘焙',
  servings: 10,
  totalMinutes: 150,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '较难',
  summary: '十个。豆沙自己用 200 克红豆煮，咸蛋黄 10 个。190°C 烤 18–20 分钟。',
  ingredientGroups: [
    {
      name: '豆沙',
      items: [
        {
          name: '红豆',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 700, unit: 'g' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          alternative: {
            name: '小苏打',
            amount: { quantity: 0.125, unit: '小勺' },
          },
        },
        {
          name: '油',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '红糖',
          amount: { quantity: 100, unit: 'g' },
          alternative: {
            name: '黑糖',
            amount: { quantity: 100, unit: 'g' },
          },
        },
      ],
    },
    {
      name: '蛋黄',
      items: [
        {
          name: '咸鸭蛋',
          amount: { quantity: 10, unit: '个' },
          note: '煮熟取黄',
        },
      ],
    },
    {
      name: '水皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 55, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 35, unit: 'g' },
        },
      ],
    },
    {
      name: '油皮',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 90, unit: 'g' },
          alternative: {
            name: '低筋面粉',
            amount: { quantity: 90, unit: 'g' },
          },
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 2, unit: '个' },
          note: '刷面',
        },
        {
          name: '黑芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '红豆加 700 克水和一点点碱面煮烂，加 120 克油和 100 克红糖炒成豆沙，放凉。',
    '咸蛋黄蒸熟。豆沙包住蛋黄。',
    '水皮和油皮分别揉好。油皮包进水皮，擀开折叠几次，再包馅。',
    '刷蛋黄，沾黑芝麻。预热 190°C 烤 18–20 分钟。',
  ],
  tips: [
    '豆沙的油有 120 克，和油皮的 60 克黄油不是同一份。',
    '黑芝麻没有克数，沾在表面即可。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Jsqhb8i4ntU',
    title: '蛋黄酥 Yolk Pastry',
  },
};
