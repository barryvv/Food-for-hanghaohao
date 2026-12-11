import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const baoJianBing: Recipe = {
  id: 'bao-jian-bing',
  name: '薄煎饼',
  category: '主食',
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '绿豆、玉米、面粉三种糊。',
  ingredientGroups: [
    {
      name: '绿豆糊',
      items: [
        {
          name: '绿豆粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 400, unit: 'g' },
        },
      ],
    },
    {
      name: '玉米糊',
      items: [
        {
          name: '玉米粉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 170, unit: 'g' },
        },
      ],
    },
    {
      name: '面粉糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 230, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '三种粉各自加水调成糊。',
    '平底锅摊薄，两面烙熟。',
  ],
  tips: [
    '三种糊是对照，一次做一种就行。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=x3X24u6XCvE',
    title: '薄煎饼',
  },
};
