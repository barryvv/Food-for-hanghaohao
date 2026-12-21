import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaoJi: Recipe = {
  id: 'kao-ji',
  name: '烤鸡',
  category: '家常菜',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.5 到 2 公斤整鸡。220°C 先烤 40 分钟，刷蜂蜜生抽，再烤 10–15 分钟。配菜没有写克数。',
  ingredientGroups: [
    {
      name: '腌料',
      items: [
        {
          name: '整鸡',
          amount: { quantity: [1500, 2000], unit: 'g' },
        },
        {
          name: '小茴香',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '香菜籽',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '孜然',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '大蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '小辣椒',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '红薯',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '土豆',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '绿皮小南瓜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '蜂蜜汁',
      items: [
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '鸡擦干。香料、2 小勺盐、蒜、葱、辣椒和 1 小勺生抽抹遍鸡身，腌一会儿。',
    '配菜切块，用橄榄油、孜然、辣椒粉和盐拌一下，铺在烤盘上，鸡放中间。配菜用量她没写。',
    '预热 220°C 烤 40 分钟。',
    '把 1 小勺生抽和 1 小勺蜂蜜拌匀，刷在鸡皮上，再烤 10–15 分钟。',
  ],
  tips: [
    '刷皮的生抽和腌的时候那 1 小勺是分开的。',
    '配菜没有克数，跟着鸡一起烤就行。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=tCVyqacA8Co',
    title: '烤鸡 Roast Whole Chicken',
  },
};
