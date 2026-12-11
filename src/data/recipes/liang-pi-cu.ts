import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangPiCu: Recipe = {
  id: 'liang-pi-cu',
  name: '凉皮醋',
  category: '家常菜',
  servings: 4,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '岐山擀面皮系列里的醋。',
  ingredientGroups: [
    {
      name: '醋',
      items: [
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '蒜',
          amount: { quantity: 6, unit: '瓣' },
        },
        {
          name: '香叶',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '草果',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '水、香叶、八角和草果煮出香味，关火。',
    '放蒜和糖，晾凉，用来调凉皮。',
  ],
  tips: [
    '这是系列的第三段，只有醋的用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=czMZlxUi7Vg',
    title: '陕西凉皮 岐山擀面皮 凉皮醋（3）',
  },
};
