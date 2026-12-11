import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongShaoDaiYu: Recipe = {
  id: 'hong-shao-dai-yu',
  name: '红烧带鱼',
  category: '家常菜',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两盘。带鱼 950 克。糖色用 36 克油和 30 克糖，烧鱼时再加 5 克糖、1 克盐和 10 克醋。',
  ingredientGroups: [
    {
      name: '腌',
      items: [
        {
          name: '带鱼',
          amount: { quantity: 950, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 30, unit: 'g' },
          note: '1 根',
        },
        {
          name: '生姜',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 茶勺',
        },
      ],
    },
    {
      name: '炸',
      items: [
        {
          name: '淀粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '葱',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '生姜',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '大蒜',
          amount: { quantity: 40, unit: 'g' },
          note: '约 15 瓣',
        },
        {
          name: '干辣椒',
          amount: { quantity: 2, unit: 'g' },
          note: '4 个',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '炸鱼',
        },
      ],
    },
    {
      name: '糖色和烧',
      items: [
        {
          name: '油',
          amount: { quantity: 36, unit: 'g' },
          note: '3 汤勺',
        },
        {
          name: '糖',
          amount: { quantity: 30, unit: 'g' },
          note: '2 汤勺，炒糖色',
        },
        {
          name: '糖',
          amount: { quantity: 5, unit: 'g' },
          note: '1 茶勺，烧鱼',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 茶勺，或适量',
        },
        {
          name: '醋',
          amount: { quantity: 10, unit: 'g' },
          note: '1 汤勺',
        },
      ],
    },
  ],
  steps: [
    '带鱼用 3 克盐、1 克胡椒、葱和姜腌一下。',
    '拍 10 克淀粉，炸到定型。',
    '36 克油炒 30 克糖上色，放入蒜、干辣椒和鱼。',
    '加 5 克糖、1 克盐和 10 克醋，收到汁挂在鱼上。',
  ],
  tips: [
    '糖是两份：糖色 30 克，烧鱼 5 克。',
    '盐也是两份：腌 3 克，烧的时候 1 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=dPmTItb2jr0',
    title: '红烧带鱼 炒糖色的方法',
  },
};
