import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const moYuJiaoZi: Recipe = {
  id: 'mo-yu-jiao-zi',
  name: '墨鱼饺子',
  category: '面食',
  servings: 6,
  totalMinutes: 80,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '较难',
  summary: '墨汁和进面里。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '水',
          amount: { quantity: 150, unit: 'g' },
          note: '和墨汁混合之后',
        },
        {
          name: '面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '墨鱼肉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '鸡精',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '韭菜',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '蘸',
      items: [
        {
          name: '陈醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: [1, 2], unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉用混了墨汁的 150 克水和盐揉成黑面皮。',
    '墨鱼和鸡腿剁馅，加胡椒、花椒、鸡精、盐、姜、韭菜和香油。',
    '包好煮熟，蘸醋、生抽、香油和辣椒油。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=76-m67QI3vM',
    title: '墨鱼饺子',
  },
};
