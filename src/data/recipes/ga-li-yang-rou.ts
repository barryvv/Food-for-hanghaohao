import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const gaLiYangRou: Recipe = {
  id: 'ga-li-yang-rou',
  name: '咖喱羊肉',
  category: '家常菜',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '700 克带骨羊肉，先用酸奶和香料腌。油有 150 克。香菜和青辣椒没有用量。',
  ingredientGroups: [
    {
      name: '腌肉',
      items: [
        {
          name: '带骨羊肉',
          amount: { quantity: 700, unit: 'g' },
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '孜然粉',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 7, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '黄姜粉',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '混合香料',
          amount: { quantity: 5, unit: 'g' },
          note: 'garam masala，1.5 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '原味酸奶',
          amount: { quantity: 100, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '姜蒜泥',
          amount: { quantity: 18, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
    {
      name: '炖',
      items: [
        {
          name: '油',
          amount: { quantity: 150, unit: 'g' },
          note: '3/4 杯',
        },
        {
          name: '洋葱',
          amount: { quantity: 400, unit: 'g' },
          note: '4 个小的',
        },
        {
          name: '西红柿',
          amount: { quantity: 300, unit: 'g' },
          note: '2 个小的',
        },
        {
          name: '番茄膏',
          amount: { quantity: 12, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '草果',
          amount: { quantity: 3, unit: 'g' },
          note: '1 个',
        },
        {
          name: '桂皮',
          amount: { quantity: 2, unit: 'g' },
          note: '几小块',
        },
        {
          name: '豆蔻',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '丁香',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '香叶',
          amount: { quantity: 2, unit: 'g' },
          note: '几片',
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '青辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '羊肉和腌料抓匀，腌到入味。',
    '150 克油把洋葱炒到变色，下草果、桂皮、豆蔻、丁香和香叶。',
    '放入羊肉、西红柿和番茄膏，收到汤汁能挂在肉上。',
    '出锅前撒香菜和青辣椒。这两样没有用量。',
  ],
  tips: [
    '油是 150 克，这道咖喱靠这些油把香料炒出来。',
    '混合香料她写的是 garam masala，5 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=z1Ywh2a8EWs',
    title: '咖喱羊肉 Curry Lamb',
  },
};
