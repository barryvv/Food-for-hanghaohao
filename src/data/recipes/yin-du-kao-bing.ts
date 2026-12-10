import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yinDuKaoBing: Recipe = {
  id: 'yin-du-kao-bing',
  name: '印度烤饼',
  category: '主食',
  servings: 5,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十张蒜香烤饼。酸奶和水把面和得很软，石头预热到 290°C，每张烤 2–3 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '原味酸奶',
          amount: { quantity: 150, unit: 'g' },
          note: '半杯加 2 大勺',
        },
        {
          name: '室温水',
          amount: { quantity: 400, unit: 'g' },
          note: '1.5 杯加 2 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 750, unit: 'g' },
          note: '5 杯',
        },
      ],
    },
    {
      name: '刷面',
      items: [
        {
          name: '蒜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黄油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '除了面粉，其他材料先混合，再加入面粉揉到大致均匀，醒 20 分钟。',
    '揉 1 分钟，发酵 1.5 小时，中途再揉 1 分钟。',
    '分成 10 份，滚圆，醒 30 分钟。',
    '披萨石放进烤箱，用最高温预热到约 290°C。饼擀开，烤 2–3 分钟，可以开烤炙帮助上色。',
    '出炉刷蒜蓉黄油。黄油和蒜的用量她没有写进配方表。',
  ],
  tips: [
    '水加酸奶一共 550 克，对 750 克面粉，面团是软的。太硬烤出来是死面饼。',
    '石头要先烧热。她说面软、炉热，这两件做到就差不多了。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ScbNR-IdfAA',
    title: '印度烤饼 Garlic Naan',
  },
};
