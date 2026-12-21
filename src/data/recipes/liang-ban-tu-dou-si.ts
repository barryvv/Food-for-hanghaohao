import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangBanTuDouSi: Recipe = {
  id: 'liang-ban-tu-dou-si',
  name: '凉拌土豆丝',
  category: '凉菜',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '土豆丝拌葱蒜和米醋。',
  ingredientGroups: [
    {
      name: '菜',
      items: [
        {
          name: '白皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒',
          amount: { quantity: 1, unit: '适量' },
          note: '几个',
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '米醋',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '土豆丝泡水。',
    '油爆花椒和辣椒，淋在土豆丝上，加盐、蒜和米醋拌匀。',
  ],
  tips: [
    '辣椒她写几个，按适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=1TwNk1w8bMQ',
    title: '凉拌土豆丝',
  },
};
