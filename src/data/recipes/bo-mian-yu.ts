import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const boMianYu: Recipe = {
  id: 'bo-mian-yu',
  name: '拨面鱼',
  category: '面食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '面糊 280 克面粉对 250 克水，用筷子拨进番茄汤里。香油和白胡椒没有用量。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 280, unit: 'g' },
          note: '1 又 3/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
      ],
    },
    {
      name: '番茄汤',
      items: [
        {
          name: '西红柿',
          amount: { quantity: 450, unit: 'g' },
          note: '4 个小的',
        },
        {
          name: '葱',
          amount: { quantity: 15, unit: 'g' },
          note: '1 根',
        },
        {
          name: '酱油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '开水',
          amount: { quantity: 1500, unit: 'g' },
          note: '6 杯',
        },
        {
          name: '豆腐',
          amount: { quantity: 100, unit: 'g' },
          note: '1 小块',
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 15, unit: 'g' },
          note: '2 根',
        },
      ],
    },
  ],
  steps: [
    '西红柿、葱、15 克酱油、4 克盐和 1500 克开水煮成汤，放入豆腐。',
    '280 克面粉、250 克水和 2 克盐调成糊。',
    '用筷子把面糊拨进滚汤里，煮到浮起。淋香油，撒白胡椒和香菜。',
  ],
  tips: [
    '香油和胡椒她写适量。',
    '面糊很稀，这是拨面，不是手擀面条。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=7oDOloEnt2M',
    title: '拨面鱼',
  },
};
