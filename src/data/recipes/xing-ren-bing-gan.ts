import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xingRenBingGan: Recipe = {
  id: 'xing-ren-bing-gan',
  name: '杏仁饼干',
  category: '烘焙',
  servings: 10,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '大约 30 块，糖不多。',
  ingredientGroups: [
    {
      name: '饼干',
      items: [
        {
          name: '黄油',
          amount: { quantity: 227, unit: 'g' },
          note: '室温',
        },
        {
          name: '白糖',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
        },
        {
          name: '杏仁粉',
          amount: { quantity: 115, unit: 'g' },
        },
        {
          name: '糖蜜',
          amount: { quantity: 20, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '黄油和糖打匀，拌入面粉、淀粉、盐、杏仁粉和糖蜜。',
    '分出大约 30 块，烤到浅金黄。',
  ],
  tips: [
    '想更甜可以把糖翻倍。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=p68A0oE_KaU',
    title: '杏仁饼干',
  },
};
