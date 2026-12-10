import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhengMiDanGao: Recipe = {
  id: 'zheng-mi-dan-gao',
  name: '蒸米蛋糕',
  category: '甜品',
  servings: 6,
  totalMinutes: 70,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '粘米粉、鸡蛋、糖、牛奶和油。6×4 寸模具，中小火蒸 50 分钟。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '粘米粉',
          amount: { quantity: 140, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 5, unit: '个' },
          note: '大鸡蛋',
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 70, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 20, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '粘米粉、鸡蛋、糖、牛奶和油搅匀，倒进 6×4 寸模具。',
    '水开后中小火蒸 50 分钟，到中心凝固。',
    '放凉后切块。',
  ],
  tips: [
    '油只有 20 克，糖 60 克，是清淡的蒸蛋糕。',
    '她用的是粘米粉，也就是普通大米粉，不是糯米粉。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=TjPKfEODlrI',
    title: '蒸米蛋糕 Steamed Rice Cake',
  },
};
