import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yanSuJi: Recipe = {
  id: 'yan-su-ji',
  name: '盐酥鸡',
  category: '家常菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两大鸡腿，约 360 克。豆腐乳和生抽腌，裹粗番薯粉炸。粉她写的是四分之一包，没有克数。',
  ingredientGroups: [
    {
      name: '鸡肉',
      items: [
        {
          name: '鸡腿肉',
          amount: { quantity: 360, unit: 'g' },
          note: '带皮，约 2 个',
        },
        {
          name: '生抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '豆腐乳',
          amount: { quantity: 2, unit: '块' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
      ],
    },
    {
      name: '炸',
      items: [
        {
          name: '番薯粉',
          amount: { quantity: 0.25, unit: '包' },
          note: '粗的，她没有给克数',
        },
        {
          name: '九层塔',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
      ],
    },
  ],
  steps: [
    '鸡腿切块，用生抽、豆腐乳和五香粉抓匀，腌到入味。',
    '裹上粗番薯粉。油热后炸到外壳脆、肉熟。',
    '撒 1 克白胡椒和 1 克盐，拌上九层塔。',
  ],
  tips: [
    '胡椒和盐各 1 克，是出锅后撒的，不是腌的时候放。',
    '番薯粉没有克数，按她写的四分之一包粗粉。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=SiQE6w40yeU',
    title: '盐酥鸡  Chicken Popcorn',
  },
};
