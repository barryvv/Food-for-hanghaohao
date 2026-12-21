import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yanZhuHuaSheng: Recipe = {
  id: 'yan-zhu-hua-sheng',
  name: '盐煮花生',
  category: '凉菜',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '新鲜花生加八角。',
  ingredientGroups: [
    {
      name: '煮',
      items: [
        {
          name: '新鲜花生',
          amount: { quantity: 900, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 36, unit: 'g' },
        },
        {
          name: '八角',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 1.5, unit: 'kg' },
          note: '大约',
        },
      ],
    },
  ],
  steps: [
    '花生、盐、八角加水，煮到入味。',
  ],
  tips: [
    '水她写大约 1.5 公斤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=A1RXjvkUk4Q',
    title: '盐煮花生',
  },
};
