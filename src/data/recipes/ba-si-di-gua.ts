import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const baSiDiGua: Recipe = {
  id: 'ba-si-di-gua',
  name: '拔丝地瓜',
  category: '甜品',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '红薯 500 克。糖浆用水的做法：50 克水、100 克糖，到 190–200°C 关火。另一种是同样 100 克糖加油、不加水。',
  ingredientGroups: [
    {
      name: '地瓜',
      items: [
        {
          name: '红薯',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '炸',
        },
      ],
    },
    {
      name: '糖浆',
      items: [
        {
          name: '水',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯。第二种做法不加水，改加一点点油',
        },
        {
          name: '糖',
          amount: { quantity: 100, unit: 'g' },
          note: '1/2 杯',
        },
      ],
    },
  ],
  steps: [
    '红薯切块，炸到熟，沥干。',
    '50 克水加 100 克糖，熬到 190–200°C 关火。',
    '炸好的红薯倒进糖浆，翻匀，能拔出丝。',
    '若不用水：同样 100 克糖加一点点油，糖全化就关火。两种不要叠在一起。',
  ],
  tips: [
    '她给了温度：375–390°F。',
    '第二种油只写了一点点，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=tRLYIYClKnQ',
    title: '拔丝地瓜',
  },
};
