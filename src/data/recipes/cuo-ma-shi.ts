import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const cuoMaShi: Recipe = {
  id: 'cuo-ma-shi',
  name: '搓麻食',
  category: '主食',
  servings: 3,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '小面鱼配黄花木耳。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '土豆淀粉',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
        },
      ],
    },
    {
      name: '汤',
      items: [
        {
          name: '黄花菜',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '木耳',
          amount: { quantity: 0.5, unit: '杯' },
          note: '泡发',
        },
        {
          name: '花菇',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜苗',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '淀粉、盐、水和面粉揉匀，搓成小鱼。',
    '黄花、木耳、花菇和香料煮开，下面鱼煮熟，滴香油。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=JpIymnVO5eY',
    title: '搓麻食',
  },
};
