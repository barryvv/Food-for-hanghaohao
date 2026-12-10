import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianSanWenYu: Recipe = {
  id: 'jian-san-wen-yu',
  name: '葱油煎三文鱼',
  category: '家常菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三文鱼一斤。鲜味酱油一共 1.5 小勺：1 小勺腌，半小勺起锅。葱姜蒜和干辣椒没有用量。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '三文鱼',
          amount: { quantity: 500, unit: 'g' },
          note: '一斤',
        },
        {
          name: '鲜味酱油',
          amount: { quantity: 1, unit: '小勺' },
          note: '腌半小时',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '葱油',
      items: [
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '鲜味酱油',
          amount: { quantity: 0.5, unit: '小勺' },
          note: '起锅时加',
        },
      ],
    },
  ],
  steps: [
    '三文鱼切块，用 1 小勺鲜味酱油腌半小时。',
    '温油把葱、姜、蒜和干辣椒煎香，葱绿留一点颜色，先捞出。',
    '把鱼煎熟。',
    '倒回葱姜蒜和辣椒，加半小勺酱油，起锅。',
  ],
  tips: [
    '两处酱油不要一次倒完。腌是 1 小勺，出锅是半小勺。',
    '葱姜蒜和辣椒她只写了适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=1054NgOW-pg',
    title: '葱油蒜香煎三文鱼',
  },
};
