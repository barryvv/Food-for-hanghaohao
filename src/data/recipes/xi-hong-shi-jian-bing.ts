import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiHongShiJianBing: Recipe = {
  id: 'xi-hong-shi-jian-bing',
  name: '西红柿煎饼',
  category: '主食',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '西红柿鸡蛋面糊。',
  ingredientGroups: [
    {
      name: '糊',
      items: [
        {
          name: '西红柿',
          amount: { quantity: 3, unit: '个' },
          note: '小的，或 2 个稍大的',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '西红柿切碎，和葱、鸡蛋、面粉、盐、胡椒、泡打粉调成糊。',
    '平底锅摊成饼，两面煎熟。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=GSck2h_XqAE',
    title: '西红柿煎饼',
  },
};
