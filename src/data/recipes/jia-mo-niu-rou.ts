import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiaMoNiuRou: Recipe = {
  id: 'jia-mo-niu-rou',
  name: '夹馍牛肉',
  category: '家常菜',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛腱 1.4 公斤加小牛腩 0.9 公斤。先用 75 克盐和 1.25 公斤水腌，炖的时候盐一共 16 克。饼在坨坨馍那条。',
  ingredientGroups: [
    {
      name: '腌',
      items: [
        {
          name: '牛腱',
          amount: { quantity: 1400, unit: 'g' },
        },
        {
          name: '小牛腩',
          amount: { quantity: 900, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 75, unit: 'g' },
          note: '1/4 杯加 1 小勺',
        },
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '水',
          amount: { quantity: 1250, unit: 'g' },
          note: '5 杯',
        },
      ],
    },
    {
      name: '炖',
      items: [
        {
          name: '生姜',
          amount: { quantity: 80, unit: 'g' },
          note: '一大块',
        },
        {
          name: '糖',
          amount: { quantity: 35, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '八角',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 2, unit: '小段' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '丁香',
          amount: { quantity: 6, unit: '个' },
        },
        {
          name: '草果',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '小茴香',
          amount: { quantity: 8, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 16, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '老抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '肉放进 1.25 公斤水、75 克盐和 5 克花椒里腌。',
    '捞出。锅里放姜、糖、香料、5 克干辣椒、16 克盐、生抽和老抽，加水没过，小火炖到软。',
    '夹进坨坨馍。',
  ],
  tips: [
    '腌的 75 克盐和炖的 16 克盐是两锅。',
    '花椒也是两份，各 5 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Z1rNXs6Vtms',
    title: '牛肉夹馍 牛肉的做法',
  },
};
