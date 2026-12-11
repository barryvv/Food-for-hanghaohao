import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const wanNengMianTuan: Recipe = {
  id: 'wan-neng-mian-tuan',
  name: '万能面团',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '400 克面粉、240 克水，水面 60%。酵母 4 克。盐、糖、油她说可以不加：煮的不放油，烤的油可以多。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 240, unit: 'g' },
          note: '面粉的 60%',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1%',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '0.5%，可以不加',
          optional: true,
        },
        {
          name: '糖',
          amount: { quantity: 15, unit: 'g' },
          note: '4%，可以不加',
          optional: true,
        },
        {
          name: '油',
          amount: { quantity: 15, unit: 'g' },
          note: '4%。煮食用不放，烤食可以多',
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉揉匀。盐、糖、油按用途决定放不放。',
    '发酵到变大，再做成馒头、饼或面包。',
  ],
  tips: [
    '这是一个基础面团，不是某一道成品。',
    '百分比按面粉算。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=LHEcT58pZis',
    title: '万能面团',
  },
};
