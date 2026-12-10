import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangCongBingGan: Recipe = {
  id: 'xiang-cong-bing-gan',
  name: '香葱饼干',
  category: '烘焙',
  servings: 4,
  totalMinutes: 35,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '七个咸饼干。重奶油 90 克，也可以换成 75 克水或牛奶。205°C 烤 22 分钟。甜味是另一套，不要叠用。',
  ingredientGroups: [
    {
      name: '咸',
      items: [
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '油',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '泡打粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '重奶油',
          amount: { quantity: 90, unit: 'g' },
          note: '1/3 杯加 2 小勺，或改用 75 克水或牛奶',
        },
      ],
    },
    {
      name: '甜味另一套',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 60, unit: 'g' },
          optional: true,
        },
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          optional: true,
        },
        {
          name: '泡打粉',
          amount: { quantity: 2, unit: 'g' },
          optional: true,
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
          optional: true,
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
          optional: true,
        },
        {
          name: '重奶油',
          amount: { quantity: 90, unit: 'g' },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '咸的：葱用 2 克盐和 3 克油拌一下。',
    '黄油切小粒，和面粉、泡打粉混匀，再加入鸡蛋和奶油，拌到刚没有干粉。',
    '马上压成 7 份。预热 205°C 烤 22 分钟。',
    '想做甜的，就换成糖那一套，不要两套一起加。',
  ],
  tips: [
    '拌匀就烤，不给面筋时间。',
    '奶油可以换成 75 克水或牛奶。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ZIWXcUrm_KE',
    title: '香葱饼干 Scallion Biscuits',
  },
};
