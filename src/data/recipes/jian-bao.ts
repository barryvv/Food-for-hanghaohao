import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianBao: Recipe = {
  id: 'jian-bao',
  name: '煎包',
  category: '面食',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '中等',
  summary: '约 40 个小煎包。水面可以是 210 到 225 克。馅用 9 个鸡腿和 100 克鸡汤。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: [210, 225], unit: 'g' },
          note: '225 克，潮湿可以少 15 克',
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '鸡腿',
          amount: { quantity: 9, unit: '个' },
        },
        {
          name: '鸡汤',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '美极鲜酱油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '葱',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '面粉',
          amount: { quantity: 1.5, unit: '大勺' },
          note: '拌进馅里，吸住汤',
        },
      ],
    },
    {
      name: '蘸水',
      items: [
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉和 210–225 克水、酵母、盐、糖、油揉成很软的面团，发酵到松。',
    '鸡腿去骨剁碎，加鸡汤和调味、姜葱，再加 1.5 大勺面粉吸水。',
    '分成约 40 个小剂，包成褶子朝上的包子。',
    '平锅放油，摆入包子，煎到下底金黄，再淋少许水盖上，焖到皮熟。',
    '蘸水按上面的勺量调一小碟。',
  ],
  tips: [
    '面团宁可用 210 克水也不要和硬。她说超软的皮才适合煎包。',
    '馅里那 1.5 大勺面粉是吸鸡汤的，不是饼皮。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=gwdsNkqbu8g',
    title: '煎包  Pan Fried Buns, 软面包子包法',
  },
};
