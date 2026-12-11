import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongShaoNiuZiGu: Recipe = {
  id: 'hong-shao-niu-zi-gu',
  name: '红烧牛仔骨',
  category: '家常菜',
  servings: 4,
  totalMinutes: 120,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1 公斤普通牛仔骨。西红柿膏按中文是 1 小勺。盐 1/8 小勺。芝麻和葱花没有用量。',
  ingredientGroups: [
    {
      name: '排骨',
      items: [
        {
          name: '牛仔骨',
          amount: { quantity: 1000, unit: 'g' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '小块' },
        },
        {
          name: '丁香',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '西红柿膏',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '1 大勺油把排骨煎上色，加 1 大勺糖。',
    '放入香料、葱姜、1 小勺西红柿膏、2 大勺生抽、1 小勺老抽和 1/8 小勺盐。',
    '加水没过，小火或高压锅炖到筋软。撒芝麻和葱花。',
  ],
  tips: [
    '英文把西红柿膏写成 1 大勺，中文是 1 小勺，跟中文。',
    '适合普通排骨，不是雪花排。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=etSdP9CFmko',
    title: '红烧牛仔骨',
  },
};
