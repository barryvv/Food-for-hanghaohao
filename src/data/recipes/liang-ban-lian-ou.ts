import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangBanLianOu: Recipe = {
  id: 'liang-ban-lian-ou',
  name: '凉拌莲藕',
  category: '凉菜',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '莲藕一节。盐 4 克，热油 15 克，醋 3 克，糖 4 克。',
  ingredientGroups: [
    {
      name: '莲藕',
      items: [
        {
          name: '莲藕',
          amount: { quantity: 1, unit: '节' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '干辣椒',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '热油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '醋',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
  ],
  steps: [
    '莲藕切片，焯到刚断生，过凉。',
    '葱姜和 3 个干辣椒放在藕上，撒 4 克盐。',
    '15 克油烧热泼上，再淋 3 克醋和 4 克糖。',
  ],
  tips: [
    '藕只写了一节，没有克数。',
    '油、醋、糖、盐都是克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OMFJxnYWkfU',
    title: '凉拌莲藕',
  },
};
