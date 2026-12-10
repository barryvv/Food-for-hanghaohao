import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongMenYangRou: Recipe = {
  id: 'hong-men-yang-rou',
  name: '红焖羊肉',
  category: '家常菜',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.2 公斤带骨羊肉。先用糖上色，再加豆瓣酱小火焖。虾仁她写了 1 小勺。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '带骨羊肉',
          amount: { quantity: 1200, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '葱白',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '白胡椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香菜籽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '条' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '虾仁',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '小把' },
        },
      ],
    },
  ],
  steps: [
    '3 大勺油加 2 大勺糖熬到上色，放入羊肉翻匀。',
    '加入葱白、姜、白胡椒、香菜籽、花椒、八角、桂皮、干辣椒、豆瓣酱、1 小勺虾仁和 1 大勺生抽。',
    '加一点水，盖严，小火焖到肉软但还不烂。水量她没写死。',
    '出锅撒一小把香菜。',
  ],
  tips: [
    '颜色来自糖色和豆瓣酱，不是老抽。这条配方里没有老抽。',
    '虾仁只有 1 小勺，是提鲜，不是主料。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uelEUHAswIw',
    title: '红焖羊肉 Braised Lamb',
  },
};
