import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangLaTuDou: Recipe = {
  id: 'xiang-la-tu-dou',
  name: '香辣土豆',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '200 克小土豆。先蒸熟，再把皮煎焦。油 30 克，盐 3 克。',
  ingredientGroups: [
    {
      name: '土豆',
      items: [
        {
          name: '小土豆',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '大蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '红辣椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 30, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '熟芝麻',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '比 1/4 小勺多一点',
        },
      ],
    },
  ],
  steps: [
    '小土豆蒸熟，放凉后拍一下或压扁。',
    '30 克油把土豆煎到皮焦。',
    '下蒜、辣椒、三种粉和 3 克盐，撒 10 克熟芝麻和葱。',
  ],
  tips: [
    '先蒸再煎，里面才干面，皮才焦。',
    '三种粉各 1 克，不要抓一大把。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=s8xtNdq1miI',
    title: '香辣土豆 Spicy Baby Potatoes',
  },
};
