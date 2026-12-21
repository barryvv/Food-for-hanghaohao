import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const cuiPiJi: Recipe = {
  id: 'cui-pi-ji',
  name: '脆皮鸡',
  category: '家常菜',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一只三黄鸡或童子鸡，没有写重量。煮或烤之前用花椒、盐和生抽抹一遍。表面撒料两套，二选一。',
  ingredientGroups: [
    {
      name: '鸡',
      items: [
        {
          name: '三黄鸡',
          amount: { quantity: 1, unit: '只' },
          alternative: {
            name: '童子鸡',
            amount: { quantity: 1, unit: '只' },
          },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '汤勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '汤勺' },
        },
      ],
    },
    {
      name: '撒料',
      items: [
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
        },
      ],
    },
    {
      name: '另一套撒料',
      items: [
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '茶勺' },
          optional: true,
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '茶勺' },
          optional: true,
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '鸡洗净擦干。花椒、1 茶勺盐和 1 汤勺生抽抹遍，和葱姜一起腌一会儿。',
    '按她视频里免油炸的办法把鸡做熟，皮要收干。',
    '出锅后只撒一套料：花椒粉加盐，或者孜然、辣椒粉加盐。不要两套盐叠在一起。',
  ],
  tips: [
    '鸡没有公斤数。撒料的茶勺数来自她的英文简介。',
    '两套撒料是或者的关系。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=DBEpw0WCL8s',
    title: '脆皮鸡',
  },
};
