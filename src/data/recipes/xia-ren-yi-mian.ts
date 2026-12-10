import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaRenYiMian: Recipe = {
  id: 'xia-ren-yi-mian',
  name: '蒜香虾仁意面',
  category: '主食',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两人份。干意面她没写克数，可以用两把新鲜面。酱是 240 克淡奶油和 30 克帕玛森。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '新鲜意面',
          amount: { quantity: 2, unit: '把' },
          alternative: {
            name: '干意面',
            amount: { quantity: 1, unit: '适量' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺，煮面水',
        },
      ],
    },
    {
      name: '虾和酱',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺，腌虾',
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺，腌虾',
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '大蒜',
          amount: { quantity: 25, unit: 'g' },
          note: '约 3 瓣',
        },
        {
          name: '洋葱',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '欧芹',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '淡奶油',
          amount: { quantity: 240, unit: 'g' },
          note: '脂肪约 10%，1 杯',
        },
        {
          name: '帕玛森奶酪',
          amount: { quantity: 30, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '虾仁用 2 克盐和 1 克胡椒抓匀。',
    '煮面的水加 8 克盐。面煮到刚熟，捞出留一点面汤。',
    '橄榄油炒香蒜、洋葱和红辣椒，下虾仁变色。',
    '倒入淡奶油和帕玛森，放欧芹，拌入面条，太干就加一勺面汤。',
  ],
  tips: [
    '奶油她写的是脂肪含量大约 10% 的淡奶油，不是 35% 的重奶油。',
    '干意面没有克数。新鲜面按两把。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=s1AGZVxOK_k',
    title: '蒜香虾仁意面 Shrimp Alfredo',
  },
};
