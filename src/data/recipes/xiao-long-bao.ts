import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaoLongBao: Recipe = {
  id: 'xiao-long-bao',
  name: '小笼包',
  category: '面食',
  servings: 4,
  totalMinutes: 120,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '面团 400 克面粉、260 克水。牛肉馅 400 克，另有 5 克味精。面糊水是煎的时候用的，可以不煎。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 260, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '蚝油',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '味精',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '生抽',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '老抽',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '葱',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '洋葱',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '香油',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '牛肉碎',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '面粉',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
    {
      name: '面糊水',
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
    '酵母化进水，和面粉、泡打粉、油揉匀，发酵到松。',
    '牛肉加蚝油、盐、味精、生抽、老抽、100 克水、香油和 1 小勺面粉搅上劲，再拌姜、葱、洋葱和鸡蛋。',
    '包好，蒸熟。若要煎，用 1 大勺面粉、半大勺淀粉、半小勺泡打粉和 1 杯水调糊，淋进锅里。',
  ],
  tips: [
    '这和灌汤包子不是同一条。这条有 5 克味精。',
    '面糊水是可选的煎法。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=JOMRxtRuKsI',
    title: '小笼包',
  },
};
