import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const moGuJiPian: Recipe = {
  id: 'mo-gu-ji-pian',
  name: '蘑菇鸡片',
  category: '家常菜',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '她的炒菜公式，这一版是蘑菇鸡片。鸡胸只写了一块，青椒和蘑菇没有克数。',
  ingredientGroups: [
    {
      name: '鸡片',
      items: [
        {
          name: '鸡胸肉',
          amount: { quantity: 1, unit: '块' },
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
          name: '生抽',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
          note: '抓进肉里',
        },
        {
          name: '香醋',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '豆豉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '青椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蘑菇',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '水淀粉',
      items: [
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '鸡胸切片，用盐、胡椒、生抽、1 大勺水、淀粉、1 大勺油和香醋抓匀。',
    '热锅滑散鸡片，盛出。',
    '炒香蒜、干辣椒和豆豉，下青椒和蘑菇。',
    '倒回鸡片，淋入水淀粉，收到亮汁。',
  ],
  tips: [
    '鸡胸没有重量，就按一块。青椒和蘑菇她只写了配菜。',
    '上浆的盐和水淀粉里的盐是分开的两份 1/8 小勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ObPVbZZcqho',
    title: '炒鸡肉丝 蘑菇鸡片',
  },
};
