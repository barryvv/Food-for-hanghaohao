import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiDanGuanBingBan: Recipe = {
  id: 'ji-dan-guan-bing-ban',
  name: '半发面鸡蛋饼',
  category: '面食',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '不用往饼里灌蛋。面粉两杯，酵母半茶勺，油 1 茶勺，一个鸡蛋，水是半杯再加两大勺。',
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
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '茶勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '室温水',
          amount: { quantity: 0.5, unit: '杯' },
          note: '还要再加 2 大勺',
        },
      ],
    },
  ],
  steps: [
    '酵母、盐、油和鸡蛋和进水。水是半杯再加 2 大勺。',
    '和两杯面粉，醒成半发面。',
    '擀成饼，少油煎到金黄。蛋在面里，不用再灌。',
  ],
  tips: [
    '这和之前两条灌饼不是同一做法。',
    '水的 2 大勺写在备注里，不好和半杯合成一个数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OQTz_WsTjhs',
    title: '鸡蛋灌饼的做法',
  },
};
