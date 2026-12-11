import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const laHaiXianMian: Recipe = {
  id: 'la-hai-xian-mian',
  name: '辣海鲜面',
  category: '主食',
  servings: 1,
  totalMinutes: 25,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '中等',
  summary: '青口、虾和带子，配一片方便面。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '青口',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '虾仁',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '带子',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '蒜',
          amount: { quantity: 2, unit: '大勺' },
          note: '末',
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '姜',
          amount: { quantity: [4, 5], unit: '片' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '鸡精',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '甜椒粉',
          amount: { quantity: 1.5, unit: '小勺' },
        },
        {
          name: '番茄膏',
          amount: { quantity: 1.5, unit: '小勺' },
        },
        {
          name: '鱼露',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '方便面',
          amount: { quantity: 1, unit: '片' },
        },
      ],
    },
  ],
  steps: [
    '油炒蒜、辣椒、姜和葱。',
    '海鲜快炒，加盐、胡椒、鸡精、甜椒粉、番茄膏和鱼露。',
    '方便面煮好，浇上海鲜。',
  ],
  tips: [
    '她说火候是关键，海鲜不要炒老。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=QDUFe9xatNE',
    title: '辣海鲜面',
  },
};
