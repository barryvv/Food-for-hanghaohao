import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const mangGuoMaoJinJuan: Recipe = {
  id: 'mang-guo-mao-jin-juan',
  name: '芒果毛巾卷',
  category: '甜品',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '薄饼卷奶油和芒果。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '牛奶',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 25, unit: 'g' },
        },
      ],
    },
    {
      name: '奶油馅',
      items: [
        {
          name: '重奶油',
          amount: { quantity: 2, unit: '杯' },
          note: '35%',
        },
        {
          name: '糖',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '布丁粉',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '芒果',
          amount: { quantity: [2, 3], unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '牛奶、面粉、糖、鸡蛋和黄油调成糊，摊成薄饼。',
    '奶油加糖和布丁粉打成馅，夹芒果卷起冷藏。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uZ626SU5T2I',
    title: '芒果毛巾卷',
  },
};
