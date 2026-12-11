import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaYuLiu: Recipe = {
  id: 'zha-yu-liu',
  name: '炸鱼柳',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '小麦淀粉和玉米淀粉的脆糊。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '鱼柳',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒片',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蒜粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '糊',
      items: [
        {
          name: '小麦淀粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '苏打粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白醋',
          amount: { quantity: [2, 3], unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '鱼柳抹孜然、香菜籽、辣椒片、蒜粉和盐。',
    '两种淀粉加泡打粉、苏打和白醋调成糊，裹鱼炸脆。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=0xoDzScAHs0',
    title: '炸鱼柳',
  },
};
