import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const cuiPiHuangGua: Recipe = {
  id: 'cui-pi-huang-gua',
  name: '脆皮黄瓜',
  category: '凉菜',
  servings: 3,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '五根小黄瓜。4 克盐抓过，再用 10 克菜油、10 克香油、4 克干辣椒和 1 克花椒。',
  ingredientGroups: [
    {
      name: '黄瓜',
      items: [
        {
          name: '小黄瓜',
          amount: { quantity: 5, unit: '根' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 勺',
        },
        {
          name: '蔬菜油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '香油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 4, unit: 'g' },
          note: '4–5 个',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
  ],
  steps: [
    '黄瓜拍开或切段，用 4 克盐抓出一点水，沥掉。',
    '10 克菜油烧热，炸香 4 克干辣椒和 1 克花椒，浇在黄瓜上。',
    '再淋 10 克香油，拌匀。',
  ],
  tips: [
    '两种油各 10 克，一个热泼，一个直接淋。',
    '辣椒是 4 克，大约 4 到 5 个。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=kS_e3Id4Tvc',
    title: '脆皮黄瓜 Crispy Cucumber Salad',
  },
};
