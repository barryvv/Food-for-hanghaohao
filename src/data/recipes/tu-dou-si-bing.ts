import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouSiBing: Recipe = {
  id: 'tu-dou-si-bing',
  name: '土豆丝饼',
  category: '家常菜',
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '土豆丝加鸡蛋煎成饼。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: [7, 8], unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆擦丝，挤水，加盐和鸡蛋拌匀。',
    '煎成两面金黄的饼。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=3knaumTaCss',
    title: '土豆丝饼',
  },
};
