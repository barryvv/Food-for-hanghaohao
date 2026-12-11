import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuJinDong: Recipe = {
  id: 'niu-jin-dong',
  name: '牛筋冻',
  category: '凉菜',
  servings: 6,
  totalMinutes: 180,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛筋 500 克。水 1.5 到 2 公斤：做灌汤包用 2 公斤，否则 1.5 公斤。酸辣汁是另配的。',
  ingredientGroups: [
    {
      name: '牛筋',
      items: [
        {
          name: '牛筋',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '水',
          amount: { quantity: [1500, 2000], unit: 'g' },
          note: '做灌汤包用 2 公斤，否则 1.5 公斤',
        },
        {
          name: '葱白',
          amount: { quantity: 70, unit: 'g' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
    {
      name: '酸辣汁',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '生抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '醋',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '油泼辣子',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '牛筋加香料、葱白、姜、盐和水，小火煮到能冻。',
    '汤连牛筋倒进容器，冷藏到凝住。',
    '蒜、生抽、醋、糖和 15 克油泼辣子调成汁，吃的时候浇。',
  ],
  tips: [
    '水量她按用途给了区间。',
    '这锅汤也可以回到灌汤包子那条当牛筋汤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=mxgqbCwU1nw',
    title: '牛筋冻肉 Beef Tendon Aspic',
  },
};
