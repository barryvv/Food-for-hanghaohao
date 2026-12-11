import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const mianBingJiuCaiHe: Recipe = {
  id: 'mian-bing-jiu-cai-he',
  name: '免揉韭菜盒子',
  category: '面食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '煎饼皮夹韭菜鸡肉馅。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '面粉',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 450, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '韭菜',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '粉条',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '鸡肉碎',
          amount: { quantity: 100, unit: 'g' },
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
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉、盐和水调成稀糊，摊成煎饼。',
    '鸡肉加调料和鸡蛋拌匀，再拌韭菜和粉条。',
    '两张饼夹馅，烙到两面熟。',
  ],
  tips: [
    '不用揉面，皮就是煎饼。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rr8RyIUeRAw',
    title: '免揉面 韭菜盒子',
  },
};
