import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const miDouJianJiaoZong: Recipe = {
  id: 'mi-dou-jian-jiao-zong',
  name: '蜜豆尖角粽',
  category: '甜品',
  servings: 10,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 40 个小粽。',
  ingredientGroups: [
    {
      name: '粽',
      items: [
        {
          name: '糯米',
          amount: { quantity: 1, unit: 'kg' },
        },
        {
          name: '赤小豆',
          amount: { quantity: 300, unit: 'g' },
          note: '或红豆，实际大约用一半',
        },
        {
          name: '黑糖',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '粽叶',
          amount: { quantity: [40, 50], unit: '片' },
        },
        {
          name: '棉线',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '红豆和黑糖煮成蜜豆，实际包的时候大约用一半。',
    '糯米泡好，一片粽叶包成小三角。',
  ],
  tips: [
    '糯米 1 公斤写在英文用量里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=XTH2UckRDTQ',
    title: '蜜豆尖角粽',
  },
};
