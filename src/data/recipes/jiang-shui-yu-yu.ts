import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangShuiYuYu: Recipe = {
  id: 'jiang-shui-yu-yu',
  name: '浆水鱼鱼',
  category: '主食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '浆水煮出来的面鱼，酸香。',
  ingredientGroups: [
    {
      name: '面鱼',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 0.3333, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '浆水',
      items: [
        {
          name: '泡菜引子',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 2.5, unit: '升' },
          note: '下锅',
        },
        {
          name: '酸芹菜',
          amount: { quantity: [2, 3], unit: '根' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '汤里再放',
        },
        {
          name: '香油',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '配的绿豆凉粉',
      items: [
        {
          name: '绿豆凉粉',
          amount: { quantity: 1, unit: '杯' },
          note: '140克',
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
          note: '和凉粉',
        },
        {
          name: '水',
          amount: { quantity: 4, unit: '杯' },
          note: '下锅',
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '韭菜',
          amount: { quantity: 1, unit: '小把' },
          note: '150克',
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '炒韭菜',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉里一次加一杯水，抓成面鱼。',
    '芹菜、葱、蒜和辣椒用油炒香，下浆水和盐，煮开后面鱼煮熟。',
    '绿豆凉粉加水煮开，放碱和盐，盛出来配炒韭菜。',
  ],
  tips: [
    '面糊要稀，下锅才成一条一条的鱼。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=fVG27JUuquo',
    title: '浆水鱼鱼',
  },
};
