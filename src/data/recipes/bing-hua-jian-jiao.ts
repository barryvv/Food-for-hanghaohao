import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const bingHuaJianJiao: Recipe = {
  id: 'bing-hua-jian-jiao',
  name: '冰花煎饺',
  category: '面食',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '较难',
  summary: '牛肉煎饺，裙边是面糊水煎出来的。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 360, unit: 'g' },
        },
        {
          name: '热水',
          amount: { quantity: 180, unit: 'g' },
          note: '80 到 90 度',
        },
        {
          name: '油',
          amount: { quantity: 20, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '肉汤',
          amount: { quantity: 125, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '大葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '热油',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '一锅冰花水',
      items: [
        {
          name: '面粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 0.5, unit: '大勺' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '烫面加油揉成皮。',
    '牛肉和调料、肉汤、面粉、鸡蛋、葱拌成馅，包 56 到 60 个。',
    '饺子煎定型后倒入冰花水，收干到裙边脆。',
  ],
  tips: [
    '煎满 56 个大约要 3 杯水、3 大勺面粉、1 大勺半淀粉、1 小勺半泡打粉。这里写的是一锅的量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OEhIZl4spHs',
    title: '冰花煎饺',
  },
};
