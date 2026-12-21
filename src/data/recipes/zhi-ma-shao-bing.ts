import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhiMaShaoBing: Recipe = {
  id: 'zhi-ma-shao-bing',
  name: '芝麻烧饼',
  category: '面食',
  servings: 4,
  totalMinutes: 100,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '八个。油酥里有 3 克小茴香。生芝麻没有克数，靠 15 克水和 2 克面粉调成薄糊来粘。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '2 又 2/3 杯',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '小茴香',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '面粉',
          amount: { quantity: 60, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
    {
      name: '芝麻',
      items: [
        {
          name: '水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '面粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '生芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉、12 克油、2 克盐揉匀，发酵到松。',
    '小茴香、50 克油、60 克面粉和 4 克盐拌成油酥，卷进面里，做成 8 个饼。',
    '15 克水和 2 克面粉调成稀糊，刷在表面，粘生芝麻。',
    '烙或烤到皮脆。',
  ],
  tips: [
    '粘芝麻的面糊只有 2 克面粉。',
    '生芝麻没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=L36_cK7aRgk',
    title: '芝麻烧饼 Crispy Sesame Bread',
  },
};
