import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congYouSuBing: Recipe = {
  id: 'cong-you-su-bing',
  name: '葱油酥饼',
  category: '面食',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十二个小酥饼。面团带一点酵母和糖，油酥里葱是 150 克，油只有 50 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 175, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '小葱',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '面粉',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '酵母和糖化进水里，和 250 克面粉揉匀，发酵到松软。',
    '小葱切末，和小苏打、80 克面粉、五香粉、花椒粉、盐、50 克油拌成油酥。',
    '面团分成 12 份，包入油酥，擀开或卷起再盘成饼，让层次露在表面。',
    '平底锅烙到外酥里软。',
  ],
  tips: [
    '这版油比甜酥皮少。油就是 50 克，不要换成半碗。',
    '糖和盐是分开的：糖在面团里 1 大勺，盐在油酥里半小勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=55X8M68rCiQ',
    title: '葱油酥饼 Scallion Pancakes',
  },
};
