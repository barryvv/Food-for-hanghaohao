import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const youCha: Recipe = {
  id: 'you-cha',
  name: '油茶',
  category: '主食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '生面粉用牛油炒熟，配麻花和杏仁。',
  ingredientGroups: [
    {
      name: '油茶',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 3, unit: '杯' },
        },
        {
          name: '牛脂肪',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生芝麻',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
    {
      name: '一碗配料',
      items: [
        {
          name: '小麻花',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '北杏仁',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '熟芝麻',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、牛油和生芝麻在锅里炒熟，加盐。',
    '冲开后放小麻花、北杏仁、八角、熟芝麻和花椒粉。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ZKhdpIytCyw',
    title: '油茶',
  },
};
