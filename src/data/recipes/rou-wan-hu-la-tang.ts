import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const rouWanHuLaTang: Recipe = {
  id: 'rou-wan-hu-la-tang',
  name: '肉丸胡辣汤',
  category: '汤羹',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '西安牛肉丸胡辣汤。',
  ingredientGroups: [
    {
      name: '丸子',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
          note: '粒',
        },
        {
          name: '葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '一小块',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
          note: '粉',
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '汤',
      items: [
        {
          name: '莲花白',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '红萝卜',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '时令蔬菜',
          amount: { quantity: 1, unit: '适量' },
          note: '豆角等',
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '土豆淀粉',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '牛肉碎和香料、盐、淀粉拌成丸子。',
    '蔬菜煮开，丸子滑进汤里。',
    '土豆淀粉用水调开，勾进汤里。',
  ],
  tips: [
    '她写牛肉碎一斤，按 500 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=eXr1OGq3ZQ8',
    title: '西安肉丸胡辣汤',
  },
};
