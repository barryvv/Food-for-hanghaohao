import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const paiHuangGua: Recipe = {
  id: 'pai-huang-gua',
  name: '拍黄瓜',
  category: '凉菜',
  servings: 4,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '小黄瓜拍碎，蒜压成泥。醋、辣椒油和香油都按勺，没有额外的水。',
  ingredientGroups: [
    {
      name: '黄瓜',
      items: [
        {
          name: '小黄瓜',
          amount: { quantity: 6, unit: '根' },
        },
        {
          name: '盐',
          amount: { quantity: 0.67, unit: '小勺' },
          note: '2/3 小勺',
        },
        {
          name: '大蒜',
          amount: { quantity: 2, unit: '瓣' },
          note: '大瓣，压成泥',
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '香醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '黄瓜拍裂，再切段。撒 2/3 小勺盐抓匀，腌出一点水，沥掉。',
    '蒜压成泥，铺在黄瓜上。',
    '香醋、辣椒油、糖、生抽和香油淋上去，拌匀就吃。',
  ],
  tips: [
    '蒜是泥，不是片。她说这道菜的味道就靠这一步。',
    '盐是 2/3 小勺，不是整勺。拍过的黄瓜很容易变咸。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=3ivuzop0ohg',
    title: '拍黄瓜 Smacked Cucumber',
  },
};
