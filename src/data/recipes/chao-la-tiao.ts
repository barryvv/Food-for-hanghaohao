import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const chaoLaTiao: Recipe = {
  id: 'chao-la-tiao',
  name: '炒拉条子',
  category: '面食',
  servings: 3,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '她写可以炒三盘。面条 430 克面粉、250 克水。配菜里油和盐是适量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 430, unit: 'g' },
          note: '不到 3 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '大蒜',
          amount: { quantity: [5, 6], unit: '瓣' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '唐芹',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '青椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '西红柿',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '西红柿膏',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: 'g' },
          note: '一小撮',
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: 'g' },
          note: '一小撮',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '盐化进水，和面粉揉匀，醒到能拉。分成条，拉长。',
    '水开后煮熟，过凉，拌一点油。',
    '蒜、洋葱、青椒、西红柿和鸡蛋用油炒香，加 5 克番茄膏、5 克生抽、孜然和香菜籽。盐适量。',
    '下入拉条，炒匀。',
  ],
  tips: [
    '油和最后的盐没有克数。',
    '她说也可以换成肉丝，但这条写的是鸡蛋。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Ju9SdmO7tGA',
    title: '炒拉条子 Fried Hand Pulled Noodles',
  },
};
