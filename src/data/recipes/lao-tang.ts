import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const laoTang: Recipe = {
  id: 'lao-tang',
  name: '老糖',
  category: '甜品',
  servings: 6,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '糖 200 克、水 100 克、麦芽糖 50 克。到 160°C 关火，拌进 10 克小苏打，涨成蜂窝。',
  ingredientGroups: [
    {
      name: '糖',
      items: [
        {
          name: '糖',
          amount: { quantity: 200, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '水',
          amount: { quantity: 100, unit: 'g' },
          note: '不到半杯',
        },
        {
          name: '麦芽糖',
          amount: { quantity: 50, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '小苏打',
          amount: { quantity: 10, unit: 'g' },
          note: '1.5 小勺',
        },
      ],
    },
  ],
  steps: [
    '糖、水和麦芽糖一起熬。',
    '到 160°C 关火，马上拌入小苏打。',
    '倒进抹了油的盘，放凉后掰开。',
  ],
  tips: [
    '到温再放小苏打，否则不胀或反砂。',
    '放凉后表面不粘，不一定要密封。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=hLKmFQtbLUc',
    title: '焦糖 老糖',
  },
};
