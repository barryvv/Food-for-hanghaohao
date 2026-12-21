import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const douShaSuBing: Recipe = {
  id: 'dou-sha-su-bing',
  name: '豆沙酥饼',
  category: '面食',
  servings: 6,
  totalMinutes: 80,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '水皮用开水和室温水分开加。油皮 80 克面粉、40 克油。豆沙 320 克。芝麻适量。',
  ingredientGroups: [
    {
      name: '水皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 140, unit: 'g' },
        },
        {
          name: '开水',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '室温水',
          amount: { quantity: 40, unit: 'g' },
        },
      ],
    },
    {
      name: '油皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '馅和表面',
      items: [
        {
          name: '豆沙',
          amount: { quantity: 320, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '面粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '开水烫 140 克面粉，再加 40 克室温水，揉成水皮。',
    '80 克面粉、40 克油和半小勺泡打粉揉成油皮，包进水皮，擀卷出层次。',
    '包 320 克豆沙。1 大勺水和 1 小勺面粉调糊，刷面后沾芝麻。',
    '烤到层次打开。这条简介没有写温度。',
  ],
  tips: [
    '英文把表面的面粉写成 1/2 小勺，中文是 1 小勺。菜谱跟中文。',
    '芝麻没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=TK670K3LYZc',
    title: '豆沙酥饼 Red Bean Pastry',
  },
};
