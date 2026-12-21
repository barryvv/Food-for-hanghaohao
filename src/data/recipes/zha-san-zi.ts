import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaSanZi: Recipe = {
  id: 'zha-san-zi',
  name: '炸馓子',
  category: '面食',
  servings: 6,
  totalMinutes: 80,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 20 个。面粉 365 克，油 55 克，水 161 克，还可再加 1 小勺。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 365, unit: 'g' },
          note: '蓬松量 2.5 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '油',
          amount: { quantity: 55, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 161, unit: 'g' },
          note: '半杯加 2 大勺，可再加 1 小勺',
        },
        {
          name: '炸油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '盐、油和水和进面粉，揉匀醒开。',
    '做成细条，盘成扇形。',
    '下热油炸到酥、金黄。',
  ],
  tips: [
    '水 161 克是起点。',
    '一次大约 20 个。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=-NVRSRLi4EM',
    title: '炸馓子',
  },
};
