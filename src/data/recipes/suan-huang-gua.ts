import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanHuangGua: Recipe = {
  id: 'suan-huang-gua',
  name: '酸黄瓜',
  category: '凉菜',
  servings: 4,
  totalMinutes: 10080,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '七根小黄瓜，500 克晒过的水，15 克盐，正好是水重的 3%。室温避光 7 天。',
  ingredientGroups: [
    {
      name: '腌菜',
      items: [
        {
          name: '小黄瓜',
          amount: { quantity: 7, unit: '根' },
        },
        {
          name: '水',
          amount: { quantity: 500, unit: 'g' },
          note: '晒过一天或凉开水，2 杯',
        },
        {
          name: '花椒',
          amount: { quantity: 2, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '小茴香',
          amount: { quantity: 2, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '泡菜盐',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺，水重的 3%',
        },
      ],
    },
  ],
  steps: [
    '黄瓜洗净。',
    '500 克水溶进 15 克盐，加花椒、小茴香和干辣椒，倒进罐里没过黄瓜。',
    '室温避光放 7 天。',
  ],
  tips: [
    '水如果不是 500 克，盐仍按 3% 算。',
    '不要放进冰箱加速，她写的是室温。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=NVEPVd5EpIs',
    title: '酸黄瓜',
  },
};
