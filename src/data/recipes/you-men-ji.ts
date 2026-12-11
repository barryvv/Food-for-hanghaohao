import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const youMenJi: Recipe = {
  id: 'you-men-ji',
  name: '油焖鸡',
  category: '家常菜',
  servings: 4,
  totalMinutes: 80,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '较难',
  summary: '整鸡浸在油里。',
  ingredientGroups: [
    {
      name: '鸡',
      items: [
        {
          name: '整鸡',
          amount: { quantity: 1.4, unit: 'kg' },
        },
        {
          name: '蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 5, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '美极鲜',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '焦糖饼干',
          amount: { quantity: 2, unit: '个' },
        },
      ],
    },
    {
      name: '椒盐',
      items: [
        {
          name: '熟花生',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '熟芝麻',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '大勺' },
        },
        {
          name: '味精',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '鸡身塞蒜、葱和香料，抹盐、生抽、美极鲜，放两块焦糖饼干。',
    '整鸡浸在油里慢慢焖熟。',
    '吃的时候蘸花生、孜然、香菜籽、辣椒粉、芝麻、盐和味精。',
  ],
  tips: [
    '鸡的重量写在英文用量里，大约 3 磅。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=-ZnzXMTeqX0',
    title: '油焖鸡',
  },
};
