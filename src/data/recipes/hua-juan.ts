import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const huaJuan: Recipe = {
  id: 'hua-juan',
  name: '花卷',
  category: '面食',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十二个中等花卷。葱油和盐抹在擀开的面上，卷起后用刀切，再拧一下。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 500, unit: 'g' },
          note: '3 杯加 1/3 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '温水',
          amount: { quantity: 290, unit: 'g' },
          note: '1 杯加 2 大勺多一点',
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '油',
          amount: { quantity: 20, unit: 'g' },
          note: '1 大勺加 1 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '半小勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，和面粉揉匀，发酵到变大。',
    '面团擀成长片。葱切末，和 20 克油、4 克盐拌匀，抹在面上。',
    '卷起来，切成 12 段，两两叠好或直接拧成花卷。',
    '醒一会儿，水开后蒸熟，关火稍焖再开盖。',
  ],
  tips: [
    '盐在葱油里，是 4 克，不是和进整盆面。',
    '水量是 290 克。她写的是一杯再加两大勺多一点。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=6InWqwKEKGY',
    title: '花卷 浓浓葱油香 手法简单实用 一看就会',
  },
};
