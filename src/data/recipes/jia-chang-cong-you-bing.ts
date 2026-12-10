import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiaChangCongYouBing: Recipe = {
  id: 'jia-chang-cong-you-bing',
  name: '家常葱油饼',
  category: '面食',
  servings: 4,
  totalMinutes: 80,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '简单',
  summary: '另一版葱油饼。面团用水 250 克、面粉 350 克。葱是一把，没有克数。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 350, unit: 'g' },
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '面粉',
          amount: { quantity: 40, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '把' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，加油和面粉揉匀，发酵到松。',
    '40 克面粉、8 克盐、50 克油和一把葱拌成油酥。',
    '面团擀开，抹油酥，卷起盘成饼，再擀开。',
    '平底锅两面烙到层次打开。',
  ],
  tips: [
    '这版和已经收录的葱油饼不是同一条视频，水面比例也不一样。',
    '葱只写了一把。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rfPpPtUiBqQ',
    title: '家常葱油饼',
  },
};
