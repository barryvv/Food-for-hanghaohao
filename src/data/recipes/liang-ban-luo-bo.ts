import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangBanLuoBo: Recipe = {
  id: 'liang-ban-luo-bo',
  name: '凉拌萝卜',
  category: '凉菜',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '樱桃小萝卜，盐用汤勺。',
  ingredientGroups: [
    {
      name: '拌',
      items: [
        {
          name: '小萝卜',
          amount: { quantity: 1, unit: '小包' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '汤勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '白醋',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
      ],
    },
  ],
  steps: [
    '萝卜切好，用盐抓出水分。',
    '挤干，加香油、糖和白醋拌匀。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=FllFBqyJiYU',
    title: '凉拌萝卜',
  },
};
