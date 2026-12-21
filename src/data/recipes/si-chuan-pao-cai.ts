import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const siChuanPaoCai: Recipe = {
  id: 'si-chuan-pao-cai',
  name: '四川泡菜',
  category: '凉菜',
  servings: 8,
  totalMinutes: 14400,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '盐 40 克，她写的是水重的 3%。水是五杯多一些。室温避光 7 到 10 天。',
  ingredientGroups: [
    {
      name: '泡菜',
      items: [
        {
          name: '莲花白',
          amount: { quantity: 1, unit: '颗' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '豆角',
          amount: { quantity: 1, unit: '把' },
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '青椒',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '大块',
        },
        {
          name: '水',
          amount: { quantity: 5, unit: '杯' },
          note: '晒过的水，五杯多一些',
        },
        {
          name: '泡菜盐',
          amount: { quantity: 40, unit: 'g' },
          note: '约为水重的 3%',
        },
      ],
    },
  ],
  steps: [
    '菜洗净沥干，和姜、辣椒放进坛子。',
    '倒入晒过的水，溶进 40 克泡菜盐。水若不是五杯，盐按水重 3% 重算。',
    '室温避光放 7 到 10 天。',
  ],
  tips: [
    '英文把豆角写成半杯、红辣椒半杯。中文是一把、一小把，菜谱跟中文。',
    '青椒是 2 大勺，不是 2 个。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=fq0UVAUC-1s',
    title: '泡菜的做法',
  },
};
