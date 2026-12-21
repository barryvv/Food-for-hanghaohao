import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const huaShengTang: Recipe = {
  id: 'hua-sheng-tang',
  name: '花生糖',
  category: '甜品',
  servings: 6,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '花生 300 克。糖 1 杯，水半杯，小苏打半小勺。不靠温度计，看糖色。',
  ingredientGroups: [
    {
      name: '糖',
      items: [
        {
          name: '花生',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白糖',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '花生炒或烤香，拌 1/4 小勺盐和辣椒粉。',
    '1 杯糖加半杯水熬到颜色变深。',
    '离火拌入半小勺小苏打和花生，倒盘压平，放凉掰开。',
  ],
  tips: [
    '辣椒粉只有 1/4 小勺。',
    '糖和水是杯，没有克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=XoMap4cZteA',
    title: '花生糖',
  },
};
