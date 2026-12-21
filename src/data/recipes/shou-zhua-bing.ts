import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouZhuaBing: Recipe = {
  id: 'shou-zhua-bing',
  name: '手抓饼',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '发面手抓饼。面粉两杯，水是 3/4 杯再加 2 大勺。油酥里的油是半杯。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '室温水',
          amount: { quantity: 0.75, unit: '杯' },
          note: '还要再加 2 大勺',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '葱',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '面粉',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 0.5, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '酵母、盐和 1 大勺油化进水里。水按 3/4 杯，再补 2 大勺，和两杯面粉揉匀，发酵到松。',
    '三根葱切末，和 1/4 杯面粉、1/4 小勺盐、半杯油拌成油酥。',
    '面团擀开，抹油酥，卷起再盘成饼，擀开。',
    '平底锅烙到外皮焦、层次松开。',
  ],
  tips: [
    '水量是 3/4 杯加 2 大勺。杯和勺没有合成一个数，备注里留着那 2 大勺。',
    '油酥的油是半杯，比面团里那 1 大勺多得多。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=CXCpqEYIVNE',
    title: '手抓饼',
  },
};
