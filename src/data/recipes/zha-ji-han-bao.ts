import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaJiHanBao: Recipe = {
  id: 'zha-ji-han-bao',
  name: '炸鸡汉堡',
  category: '家常菜',
  servings: 8,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 8 个。',
  ingredientGroups: [
    {
      name: '鸡',
      items: [
        {
          name: '鸡胸肉',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '白脱牛奶',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '面粉',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
    {
      name: '裹粉',
      items: [
        {
          name: '面粉',
          amount: { quantity: 1.3333, unit: '杯' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '配',
      items: [
        {
          name: '小土豆',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡胸加白脱牛奶、盐、辣椒粉和蒜腌，再拍 1/4 杯面粉。',
    '另一份面粉加泡打粉、辣椒粉和盐裹上，炸脆。',
    '夹进面包，配炸小土豆。',
  ],
  tips: [
    '小土豆她写适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=sSWA3mTgTq0',
    title: '炸鸡汉堡',
  },
};
