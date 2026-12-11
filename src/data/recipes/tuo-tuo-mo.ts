import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuoTuoMo: Recipe = {
  id: 'tuo-tuo-mo',
  name: '坨坨馍',
  category: '面食',
  servings: 5,
  totalMinutes: 80,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '九个半发面馍，给牛肉夹馍用。面偏硬。碱面 0.5 克，可以换成小苏打。小火烙。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '室温水',
          amount: { quantity: 280, unit: 'g' },
          note: '不到 2 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 600, unit: 'g' },
          note: '4 杯',
        },
        {
          name: '碱面',
          amount: { quantity: 0.5, unit: 'g' },
          note: '1/8 小勺',
          alternative: {
            name: '小苏打',
            amount: { quantity: 0.5, unit: 'g' },
          },
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
  ],
  steps: [
    '酵母用水化开，和面粉、碱面、油揉成偏硬的团。',
    '醒 20 分钟，揉光滑，再发酵 30 到 45 分钟。',
    '分成 9 份，整形。',
    '小火烙熟。她的步骤写烙 7 到 8 分钟。',
  ],
  tips: [
    '这是夹馍的饼，不是白吉馍。肉的做法在另一条视频里，这里没有肉的用量。',
    '水面比低，才紧实。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=fS7yzGb8q3g',
    title: '牛肉夹馍 坨坨馍',
  },
};
