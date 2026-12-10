import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const quanMaiMianBao: Recipe = {
  id: 'quan-mai-mian-bao',
  name: '全麦面包',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '400 克全麦粉。果仁各 1/4 杯，她没有换成克。盐在面里和果仁里各 2 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '全麦面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '两杯半多一点',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '水',
          amount: { quantity: 280, unit: 'g' },
          note: '1 杯加 2 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '橄榄油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '果仁',
      items: [
        {
          name: '橄榄油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '花生仁',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '葵花籽',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '核桃仁',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和全麦粉、2 克盐、25 克橄榄油揉成团，发酵到变大。',
    '果仁用 12 克橄榄油和另外 2 克盐拌一下。',
    '面团整形成吐司，裹上或撒上果仁，再发酵到膨大。',
    '烤到全麦皮上色、内部熟透。这条简介没有写烤箱温度。',
  ],
  tips: [
    '两份盐、两份油都要留着，不要合成一次加进面里。',
    '三种果仁都是 1/4 杯，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=JKOxU2hBlfA',
    title: '全麦面包 Whole Wheat Bread',
  },
};
