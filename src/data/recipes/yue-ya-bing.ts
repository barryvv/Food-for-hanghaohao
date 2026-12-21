import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yueYaBing: Recipe = {
  id: 'yue-ya-bing',
  name: '月牙饼',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '配水盆羊肉的饼。面粉 400 克。面里盐 2 克，油酥里盐 4 克、小茴香 7 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '2.5 杯',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 5, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '碱面',
          amount: { quantity: 0.5, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '小茴香',
          amount: { quantity: 7, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '黑芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉、碱面、2 克盐揉匀，发酵。',
    '擀开，抹上 50 克油、7 克小茴香和 4 克盐，卷起做成月牙。',
    '表面刷一点油，粘黑芝麻。烙熟。',
  ],
  tips: [
    '两处盐不要合成。',
    '黑芝麻和表面的油没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ZHHAgWD55hU',
    title: '月牙饼',
  },
};
