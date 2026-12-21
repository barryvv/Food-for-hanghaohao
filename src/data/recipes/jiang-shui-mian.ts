import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangShuiMian: Recipe = {
  id: 'jiang-shui-mian',
  name: '浆水面',
  category: '主食',
  servings: 3,
  totalMinutes: 60,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '浆水下面条。',
  ingredientGroups: [
    {
      name: '浆水',
      items: [
        {
          name: '唐芹',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 0.3333, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '适量' },
          note: '几个',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '韭菜',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '芹菜加面粉和水、盐做成浆水。',
    '面条下进浆水，配韭菜和干辣椒。',
  ],
  tips: [
    '干辣椒她写几个。第二处盐写适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=k2Gs05rNveA',
    title: '浆水面',
  },
};
