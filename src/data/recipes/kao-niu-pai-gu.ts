import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaoNiuPaiGu: Recipe = {
  id: 'kao-niu-pai-gu',
  name: '烤牛排骨',
  category: '家常菜',
  servings: 4,
  totalMinutes: 180,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '900 克牛排骨，抹上干料和 15 克烧烤酱。简介没有写温度和时间。',
  ingredientGroups: [
    {
      name: '排骨',
      items: [
        {
          name: '牛排骨',
          amount: { quantity: 900, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '红糖',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 7, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '蒜粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生姜粉',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '烧烤酱',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '排骨擦干，把盐、红糖、辣椒粉、蒜粉、姜粉和 15 克烧烤酱抹匀。',
    '烤到肉软、表面有一点焦。温度和时间这条简介没有写。',
  ],
  tips: [
    '干料都有克数，不要再按瓶上的建议加。',
    '时间和温度得看肉的厚薄，她没给死数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=d7KyCdyUJ3U',
    title: '烤牛排骨 Oven Baked BBQ Beef Ribs',
  },
};
