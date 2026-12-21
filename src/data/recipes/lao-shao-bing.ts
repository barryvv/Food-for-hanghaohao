import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const laoShaoBing: Recipe = {
  id: 'lao-shao-bing',
  name: '烙烧饼',
  category: '面食',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '五种料。面粉两杯，室温水 3/4 杯。醒面一共大约 40 分钟，不要发太久。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '室温水',
          amount: { quantity: 0.75, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '汤勺' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '茶勺' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，加油、盐和面粉揉匀。',
    '醒大约 40 分钟，不要发过头。',
    '分成小饼，烙到有嚼劲。',
  ],
  tips: [
    '她说醒太久饼会发暄，嚼劲就没了。',
    '没有克数，按杯和勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=0W6A4HiqgtA',
    title: '烙烧饼',
  },
};
