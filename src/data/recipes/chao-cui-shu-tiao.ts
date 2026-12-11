import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const chaoCuiShuTiao: Recipe = {
  id: 'chao-cui-shu-tiao',
  name: '超脆薯条',
  category: '家常菜',
  servings: 3,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四个干面的土豆，裹 4 大勺淀粉再炸。盐适量。酸奶蘸酱没有用量。',
  ingredientGroups: [
    {
      name: '薯条',
      items: [
        {
          name: '土豆',
          amount: { quantity: 4, unit: '个' },
          note: '黑皮或黄皮，偏干面',
        },
        {
          name: '淀粉',
          amount: { quantity: 4, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '蘸酱',
      items: [
        {
          name: '酸奶',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆切条，裹 4 大勺淀粉。',
    '热油炸到特别酥。',
    '撒盐。酸奶蘸酱她只列了材料。',
  ],
  tips: [
    '淀粉是 4 大勺，没有克数。',
    '蘸酱全部适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=fswcwX93uG8',
    title: '超脆薯条',
  },
};
