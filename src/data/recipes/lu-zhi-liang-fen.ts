import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const luZhiLiangFen: Recipe = {
  id: 'lu-zhi-liang-fen',
  name: '卤汁凉粉',
  category: '凉菜',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '绿豆凉粉配蒜水、芥末和辣椒油，吃的时候不搅拌。',
  ingredientGroups: [
    {
      name: '凉粉',
      items: [
        {
          name: '绿豆淀粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 370, unit: 'g' },
          note: '第一次',
        },
        {
          name: '水',
          amount: { quantity: 1500, unit: 'g' },
          note: '下锅',
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
        },
      ],
    },
    {
      name: '馍',
      items: [
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 600, unit: 'g' },
        },
      ],
    },
    {
      name: '三样水',
      items: [
        {
          name: '芥末',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.3333, unit: '杯' },
          note: '分三次，调芥末',
        },
        {
          name: '蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '水',
          amount: { quantity: 0.3333, unit: '杯' },
          note: '分三次，调蒜水',
        },
        {
          name: '芝麻酱',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.5, unit: '杯' },
          note: '分三次',
        },
      ],
    },
    {
      name: '卤汁',
      items: [
        {
          name: '香料',
          amount: { quantity: 1, unit: '适量' },
          note: '草果、丁香、白芷、陈皮、八角、香叶、花椒、桂皮、茴香，没有可以不加',
        },
        {
          name: '水',
          amount: { quantity: 750, unit: 'g' },
        },
        {
          name: '鸡汤罐头',
          amount: { quantity: 200, unit: 'g' },
          note: '半罐',
        },
        {
          name: '土豆淀粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
          note: '和淀粉',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '绿豆淀粉用 370 克水化开，冲进 1500 克煮开的碱水，凉透切块。',
    '面粉、酵母、碱、水和油做成馍。',
    '芥末、蒜、芝麻酱各自按她的水调开。卤汁用香料水、鸡汤勾薄芡。',
    '碗里凉粉、馍和几样汁分开加，不要搅匀。',
  ],
  tips: [
    '香料她说没有可以不加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=v77h09t7X-0',
    title: '卤汁凉粉',
  },
};
