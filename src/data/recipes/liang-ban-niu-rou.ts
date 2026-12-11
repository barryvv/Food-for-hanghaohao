import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangBanNiuRou: Recipe = {
  id: 'liang-ban-niu-rou',
  name: '凉拌牛肉',
  category: '凉菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛五花煮熟切片。',
  ingredientGroups: [
    {
      name: '肉',
      items: [
        {
          name: '牛五花',
          amount: { quantity: 900, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '桂皮',
          amount: { quantity: 2, unit: '块' },
          note: '小块',
        },
        {
          name: '香叶',
          amount: { quantity: 4, unit: '片' },
        },
        {
          name: '姜',
          amount: { quantity: 4, unit: '片' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 8, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
      ],
    },
    {
      name: '拌',
      items: [
        {
          name: '小黄瓜',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '甜酱油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '藤椒油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '熟芝麻',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '熟花生',
          amount: { quantity: 1, unit: '小勺' },
          note: '碎',
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '小勺' },
          note: '泥',
        },
        {
          name: '辣椒油',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: [1, 2], unit: '大勺' },
          note: '或肉汤',
        },
      ],
    },
  ],
  steps: [
    '牛五花加盐、姜、葱和料酒煮熟，晾凉切片。',
    '甜酱油、藤椒油、花椒粉、芝麻、花生、蒜、辣椒油和水调成汁，拌肉和黄瓜。',
  ],
  tips: [
    '肉和煮肉的盐、姜、料酒写在英文用量里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=o1UkjwV-KHI',
    title: '凉拌牛肉',
  },
};
