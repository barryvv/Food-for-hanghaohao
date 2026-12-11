import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maLaXunJiTui: Recipe = {
  id: 'ma-la-xun-ji-tui',
  name: '麻辣熏鸡腿',
  category: '家常菜',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '七个鸡腿，约 1 公斤。锅里加 250 克水和木炭，她说熏 10 分钟。炭和那一小勺油没有更细的数。',
  ingredientGroups: [
    {
      name: '鸡腿',
      items: [
        {
          name: '鸡腿',
          amount: { quantity: 1000, unit: 'g' },
          note: '7 个',
        },
        {
          name: '花椒粉',
          amount: { quantity: 6, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 8, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '老抽',
          amount: { quantity: 6, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '熏',
      items: [
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '木炭',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '小勺' },
          note: '和木炭一起',
        },
      ],
    },
  ],
  steps: [
    '鸡腿用两种辣椒粉、五香粉、糖、生抽、老抽和 25 克油抓匀。',
    '锅里放 250 克水，上面架鸡腿。木炭加 1 小勺油点燃，盖严熏大约 10 分钟。',
    '熏完若锅留烟味，她建议水里加一小勺小苏打烧开冲一下。那一小勺不在菜的用量里。',
  ],
  tips: [
    '五香粉英文写成 1 又 1/4 茶勺，中文是 1 克、1/4 小勺。菜谱跟中文的 1 克。',
    '木炭没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=S-sZI6WGcR4',
    title: '麻辣熏鸡腿',
  },
};
