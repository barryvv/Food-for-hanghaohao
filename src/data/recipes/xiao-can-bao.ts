import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaoCanBao: Recipe = {
  id: 'xiao-can-bao',
  name: '小餐包',
  category: '烘焙',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '九个小餐包。高筋粉配温水和一块黄油，190°C 烤 20 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '温水',
          amount: { quantity: 260, unit: 'g' },
          note: '1 杯加 2 茶勺',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '糖',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 茶勺',
        },
        {
          name: '黄油',
          amount: { quantity: 20, unit: 'g' },
          note: '1 汤勺多一点',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，加入面粉、糖、盐、黄油和鸡蛋，揉到光滑。',
    '发酵到两倍大，分成 9 份，滚圆，再醒到膨大。表面刷水，沾芝麻。',
    '烤箱预热到 190°C，烤 20 分钟。',
  ],
  tips: [
    '盐只有 1 克，糖 15 克，是淡甜的餐包，不是甜面包。',
    '芝麻她没有写克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=5zPqwH8AqXI',
    title: '面包 基础面团',
  },
};
