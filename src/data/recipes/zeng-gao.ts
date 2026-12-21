import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zengGao: Recipe = {
  id: 'zeng-gao',
  name: '甑糕',
  category: '主食',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '她标 8 人份。糯米 1 公斤，红腰豆 300 克，红枣 600 克，蜜枣 200 克。热水点两次，每次 80 克。',
  ingredientGroups: [
    {
      name: '甑糕',
      items: [
        {
          name: '糯米',
          amount: { quantity: 1000, unit: 'g' },
        },
        {
          name: '红腰豆',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '红枣',
          amount: { quantity: 600, unit: 'g' },
        },
        {
          name: '蜜枣',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '热水',
          amount: { quantity: 80, unit: 'g' },
          note: '第一次',
        },
        {
          name: '热水',
          amount: { quantity: 80, unit: 'g' },
          note: '第二次',
        },
      ],
    },
  ],
  steps: [
    '糯米和红腰豆泡软。',
    '和红枣、蜜枣一层层码好，第一次浇 80 克热水。',
    '蒸到中途再浇 80 克热水，直到米豆都软。',
  ],
  tips: [
    '两次热水都是 80 克，不是一共 80 克。',
    '这是她较早的 8 人份版本。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=aFc_BgOmt8c',
    title: '甑糕 Jing-Gao',
  },
};
