import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanXiangXiaLiangMian: Recipe = {
  id: 'suan-xiang-xia-liang-mian',
  name: '蒜香虾仁凉面',
  category: '面食',
  servings: 3,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三盘。细意大利面一把，虾仁 600 克。蒜是一整头。',
  ingredientGroups: [
    {
      name: '面和虾',
      items: [
        {
          name: '细意大利面',
          amount: { quantity: 1, unit: '把' },
        },
        {
          name: '虾仁',
          amount: { quantity: 600, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '头' },
        },
        {
          name: '葱花',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '鱼露',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '黄瓜',
          amount: { quantity: 2, unit: '根' },
        },
      ],
    },
  ],
  steps: [
    '虾仁用 1/8 小勺盐、胡椒和 1 小勺淀粉抓匀，油滑熟。',
    '细面煮熟过凉。',
    '一整头蒜和葱、辣椒粉、芝麻、1/4 小勺盐用热香油泼香，再加生抽、醋、鱼露、糖和 2 大勺水。',
    '面条拌汁，铺虾仁和黄瓜。',
  ],
  tips: [
    '盐是两份：虾里 1/8 小勺，汁里 1/4 小勺。',
    '面只写了一把。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=sjEP07HHKC8',
    title: '蒜香虾仁凉面',
  },
};
