import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tianTianQuan: Recipe = {
  id: 'tian-tian-quan',
  name: '甜甜圈',
  category: '甜品',
  servings: 8,
  totalMinutes: 150,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 25 个小甜甜圈。面团有克数。巧克力酱、裹糖、肉桂和炸油没有用量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '糖',
          amount: { quantity: 35, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '牛奶',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '高筋面粉',
          amount: { quantity: 400, unit: 'g' },
          alternative: {
            name: '中筋面粉',
            amount: { quantity: 400, unit: 'g' },
          },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 50, unit: 'g' },
        },
      ],
    },
    {
      name: '炸和裹',
      items: [
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '巧克力酱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '肉桂粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋、蛋黄、糖、盐、牛奶和酵母搅匀，加入面粉揉到有筋，再揉进黄油。',
    '发酵到两倍大，分成约 25 个，搓成圈或包入巧克力酱。',
    '再醒一会儿，下热油炸到金黄。',
    '可以滚糖和肉桂。酱、糖、肉桂和油她都没写克数。',
  ],
  tips: [
    '尽量用高筋粉。没有就用筋高一些的中筋粉，两样都是 400 克。',
    '盐只有 1/8 小勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=mt_d0C4qejo',
    title: '甜甜圈 Nutella Stuffed Donuts',
  },
};
