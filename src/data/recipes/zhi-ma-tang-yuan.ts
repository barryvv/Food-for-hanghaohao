import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhiMaTangYuan: Recipe = {
  id: 'zhi-ma-tang-yuan',
  name: '芝麻汤圆',
  category: '甜品',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '黑芝麻馅用少量黄油和水搅成能流动的馅。皮是烫米面。煮的时候她还加了藕粉糊和酒酿。',
  ingredientGroups: [
    {
      name: '馅',
      items: [
        {
          name: '黑芝麻',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '碧根果',
          amount: { quantity: 30, unit: 'g' },
          alternative: {
            name: '其他坚果',
            amount: { quantity: 30, unit: 'g' },
          },
        },
        {
          name: '白糖',
          amount: { quantity: 80, unit: 'g' },
          note: '1/4 杯加 1 大勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 60, unit: 'g' },
          note: '融化，1/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '汤圆皮',
      items: [
        {
          name: '糯米粉',
          amount: { quantity: 250, unit: 'g' },
          note: '2 杯',
        },
        {
          name: '开水',
          amount: { quantity: 140, unit: 'g' },
          note: '半杯加 1 大勺',
        },
        {
          name: '室温水',
          amount: { quantity: 70, unit: 'g' },
          note: '1/4 杯加 2 小勺',
        },
      ],
    },
    {
      name: '汤',
      items: [
        {
          name: '开水',
          amount: { quantity: 800, unit: 'g' },
          note: '3 杯多一些',
        },
        {
          name: '葛粉',
          amount: { quantity: 22, unit: 'g' },
          note: '2 大勺，藕粉或玉米淀粉也可以',
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '半杯，用来化淀粉',
        },
        {
          name: '酒酿',
          amount: { quantity: 0.33, unit: '杯' },
          note: '1/3 杯',
        },
        {
          name: '糖桂花',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '芝麻和坚果炒香捣碎，加糖、融化的黄油和 30 克水，拌成能流动的馅，放凉后搓成小球。',
    '糯米粉先用开水烫，再加室温水揉到不粘手。包入芝麻球，收口搓圆。',
    '800 克水烧开，下汤圆，煮到浮起。',
    '22 克葛粉用 125 克水化开，淋进锅里搅匀。加入酒酿和糖桂花。',
  ],
  tips: [
    '黄油是 60 克，不是一碗油。她这个馅靠少量油脂就能流动。',
    '葛粉、藕粉、玉米淀粉三选一，都是 22 克，不要三种一起加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=t-pop_dGsgc',
    title: '芝麻汤圆 Sweet Rice Dumplings 简单手法包汤圆',
  },
};
