import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const songBing: Recipe = {
  id: 'song-bing',
  name: '松饼',
  category: '烘焙',
  servings: 4,
  totalMinutes: 25,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '大约 15 个。面粉 150 克、牛奶 250 克、黄油 20 克。泡打粉 1 小勺。小苏打她说可以不放，这条没写进必放。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '面粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '黄油化开。牛奶、鸡蛋、糖、盐和黄油拌匀，再筛入面粉和泡打粉。',
    '平锅小火，摊成约 15 个，表面起泡再翻面。',
  ],
  tips: [
    '泡打粉受潮就换新的，她专门提了这一点。',
    '想要碱味可以另加小苏打和一点醋，但这条配方表里没有写小苏打的量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=b-qZmKQHmJI',
    title: '松饼 Pancakes',
  },
};
