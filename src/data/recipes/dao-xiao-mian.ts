import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const daoXiaoMian: Recipe = {
  id: 'dao-xiao-mian',
  name: '刀削面',
  category: '面食',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '四五碗。面粉 800 克、水 345 克、盐 4 克。肉酱用 5 个鸡小腿和 150 克甜面酱。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 800, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 345, unit: 'g' },
        },
      ],
    },
    {
      name: '肉酱',
      items: [
        {
          name: '鸡小腿',
          amount: { quantity: 5, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '大蒜',
          amount: { quantity: 3, unit: '瓣' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '干辣椒',
          amount: { quantity: [3, 4], unit: '个' },
        },
        {
          name: '甜面酱',
          amount: { quantity: 150, unit: 'g' },
          note: '半杯',
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '热水',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '上海白菜',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '4 克盐化进 345 克水，和 800 克面粉揉成硬面，醒到能削。',
    '一手托面，削进开水。',
    '鸡腿炒香，加葱姜蒜、八角、辣椒、甜面酱、豆瓣酱、花椒粉和 1/4 杯油，加热水收到入味。',
    '面条浇肉酱。白菜适量。',
  ],
  tips: [
    '水面比低，面才削得起来。',
    '热水没有毫升。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=s11_UuiS0FI',
    title: '刀削面',
  },
};
