import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongShaoNiuRou: Recipe = {
  id: 'hong-shao-niu-rou',
  name: '红烧牛肉',
  category: '家常菜',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.5 公斤牛肩肉，先用小苏打和盐抓过。豆瓣酱可以换成沙茶酱或冬阴功酱。汤的水量她没写。',
  ingredientGroups: [
    {
      name: '牛肉',
      items: [
        {
          name: '牛肩肉',
          amount: { quantity: 1500, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '调料',
      items: [
        {
          name: '豆瓣酱',
          amount: { quantity: 1, unit: '大勺' },
          alternative: {
            name: '沙茶酱',
            amount: { quantity: 1, unit: '大勺' },
          },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '十三香',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '大块',
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '黄皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写毫升，没过肉即可',
        },
      ],
    },
  ],
  steps: [
    '牛肩切块，用小苏打和 1 小勺盐抓匀，腌一会儿，再冲掉表面的水。',
    '3 大勺油把肉煎上色，加 1 大勺糖。',
    '放入豆瓣酱或沙茶酱、花椒粉、十三香、1/4 小勺盐、干辣椒、姜、洋葱和 1 小勺酱油。',
    '加热水没过肉。她没写毫升。烧开后小火炖到软，再放土豆和胡萝卜。',
  ],
  tips: [
    '两处盐分开：抓肉 1 小勺，炖的时候 1/4 小勺。',
    '酱是 1 大勺，豆瓣、沙茶、冬阴功三选一。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=d31CCyGSGZA',
    title: '红烧牛肉',
  },
};
