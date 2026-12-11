import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const youPoLaZi: Recipe = {
  id: 'you-po-la-zi',
  name: '油泼辣子',
  category: '家常菜',
  servings: 8,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两杯油泼两样辣椒粉。醋要在油泼过之后再加，她说这是味道的关键。',
  ingredientGroups: [
    {
      name: '辣子',
      items: [
        {
          name: '辣椒粉',
          amount: { quantity: 30, unit: 'g' },
          note: '带籽，1/3 杯',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 35, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '五香粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '生姜粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '芝麻',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '香醋',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺，油泼完再加',
        },
        {
          name: '油',
          amount: { quantity: 440, unit: 'g' },
          note: '2 杯',
        },
      ],
    },
  ],
  steps: [
    '两种辣椒粉、五香粉、姜粉和芝麻放在碗里。',
    '440 克油烧热，泼在辣椒上。',
    '油稍凉一点再拌入 15 克香醋。',
  ],
  tips: [
    '带籽的 30 克和另一份 35 克都要，香气不一样。',
    '醋不能和辣椒一起等油。她说顺序决定味道。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=qAA8jA5Nu3M',
    title: '油泼辣子 Chili Oil',
  },
};
