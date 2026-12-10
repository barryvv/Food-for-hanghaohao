import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const danHuangJiang: Recipe = {
  id: 'dan-huang-jiang',
  name: '蛋黄酱',
  category: '家常菜',
  servings: 4,
  totalMinutes: 15,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '大约一杯。一个蛋黄先和 15 克柠檬汁、2 克盐、4 克芥末、12 克油搅匀，再分次打进 185 克油。',
  ingredientGroups: [
    {
      name: '蛋黄酱',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '柠檬汁',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺，白醋也可以',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '芥末酱',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '第一次，1 大勺',
        },
        {
          name: '油',
          amount: { quantity: 185, unit: 'g' },
          note: '之后分次加，大约 4/5 杯',
        },
      ],
    },
  ],
  steps: [
    '蛋黄、柠檬汁或醋、盐、芥末和第一份 12 克油搅匀。',
    '185 克油分次加，每次搅到乳化，直到变稠。',
    '大约能做出一杯。想做更多，她说按水和油的比例加，不必多加蛋黄。',
  ],
  tips: [
    '油是两段，12 克和 185 克。',
    '芥末是 4 克，不是一大勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=O3F3BmcL8sI',
    title: '蛋黄酱 Mayonnaise',
  },
};
