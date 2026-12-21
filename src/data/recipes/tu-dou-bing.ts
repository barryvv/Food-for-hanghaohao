import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouBing: Recipe = {
  id: 'tu-dou-bing',
  name: '土豆饼',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两张饼。土豆丝里加淀粉和生抽，醋和香油在出锅时淋。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 2, unit: '个' },
          note: '中等',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '新鲜辣椒',
          amount: { quantity: 1, unit: '个' },
          optional: true,
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '半小勺',
        },
        {
          name: '土豆淀粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺，玉米淀粉也可以',
        },
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '瓣' },
        },
        {
          name: '生抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '醋',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺，白醋或红醋',
        },
        {
          name: '香油',
          amount: { quantity: 3, unit: 'g' },
          note: '半小勺',
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆擦丝，挤干水。加葱、辣椒、4 克盐和 10 克淀粉抓匀。',
    '平底锅放油，把土豆丝摊成两张饼，中火煎到两面金黄。',
    '蒜末用生抽、醋和香油调成汁，淋在饼上，撒芝麻。',
  ],
  tips: [
    '淀粉 10 克就够把丝粘成饼。',
    '醋和生抽各 15 克，是淋汁，不是炒进土豆里的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=sejsQ-FIJww',
    title: '土豆饼  烹饪基础系列 （4）',
  },
};
