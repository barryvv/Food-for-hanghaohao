import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const baiCaiJiaoZi: Recipe = {
  id: 'bai-cai-jiao-zi',
  name: '百财饺子',
  category: '面食',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '较难',
  summary: '她标 5 到 6 人。绿皮用 130 克菠菜榨出的 210 克汁，面粉是汁的两倍。白面团另和。',
  ingredientGroups: [
    {
      name: '绿面团',
      items: [
        {
          name: '菠菜',
          amount: { quantity: 130, unit: 'g' },
          note: '榨出约 210 克汁',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 420, unit: 'g' },
          note: '菠菜汁的两倍',
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
    {
      name: '白面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 420, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 190, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '大白菜',
          amount: { quantity: 350, unit: 'g' },
          note: '约 1/4 棵',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
          note: '给白菜杀水',
        },
        {
          name: '葱',
          amount: { quantity: 4, unit: '根' },
        },
        {
          name: '香菇',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
          note: '炒香菇',
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 1000, unit: 'g' },
          note: '约 5 个大鸡腿',
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '鸡汤',
          amount: { quantity: 0.5, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '菠菜榨汁。210 克汁加 420 克面粉和 1/4 小勺盐，和成绿面团。',
    '白面团用 420 克面粉、190 克水和 1/4 小勺盐。',
    '白菜加 1 小勺盐杀水挤干。香菇用 1/2 小勺盐炒香。鸡腿肉剁碎，加姜和调味、半杯鸡汤搅上劲，再拌菜。',
    '绿皮和白皮叠在一起擀，包成白菜形，煮熟。',
  ],
  tips: [
    '两块面团的盐都是 1/4 小勺，馅里的盐是另外两处。',
    '鸡汤只有半杯，没有换成克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=lRhN263_W_Y',
    title: '百财饺子 Fortune Dumplings',
  },
};
