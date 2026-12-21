import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangJiaoDanGao: Recipe = {
  id: 'xiang-jiao-dan-gao',
  name: '香蕉蛋糕',
  category: '烘焙',
  servings: 8,
  totalMinutes: 100,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三根香蕉，175°C 先盖锡纸烤 1 小时，揭开再烤 10–15 分钟。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '香蕉',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 120, unit: 'g' },
          note: '融化，1/2 杯',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '红糖',
          amount: { quantity: 95, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
          note: '2 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '小苏打',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '泡打粉',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 大勺',
        },
        {
          name: '碧根果',
          amount: { quantity: 70, unit: 'g' },
          note: '1/2 杯',
        },
      ],
    },
  ],
  steps: [
    '香蕉压成泥，拌入融化的黄油、鸡蛋和红糖。',
    '面粉、盐、小苏打和泡打粉筛进去，拌匀，再拌入碧根果。',
    '倒进模具，盖锡纸。预热 175°C 烤 1 小时，揭开再烤 10–15 分钟。',
  ],
  tips: [
    '小苏打 2 克、泡打粉 4 克，两个都要，作用不一样。',
    '前一个小时盖着锡纸，是为了里面先熟、表面不焦黑。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=CfKFiBhqP5U',
    title: '香蕉蛋糕 Banana Bread',
  },
};
