import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouGongYiMian: Recipe = {
  id: 'shou-gong-yi-mian',
  name: '手工意面',
  category: '主食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一半中筋粉、一半杜兰粉，加鸡蛋。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '杜兰面粉',
          amount: { quantity: [170, 180], unit: 'g' },
          note: '1 又 1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
          note: '大约 200 克蛋液',
        },
      ],
    },
  ],
  steps: [
    '两种面粉加盐和鸡蛋揉成面团，醒后擀薄切条。',
    '新鲜意面煮的时间很短。',
  ],
  tips: [
    '杜兰粉她写 170 到 180 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=dk0U98JzhBg',
    title: '手工意面',
  },
};
