import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiTangHunTun: Recipe = {
  id: 'ji-tang-hun-tun',
  name: '鸡汤馄饨',
  category: '面食',
  servings: 3,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '馅是 200 克鸡肉。鸡骨架和鸡皮没有重量。每人碗里的盐、生抽、榨菜那些她没有写用量。',
  ingredientGroups: [
    {
      name: '鸡汤',
      items: [
        {
          name: '油',
          amount: { quantity: 4, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '鸡皮',
          amount: { quantity: 1, unit: '块' },
          note: '要更浓就用 2 块皮加 1 块鸡油',
        },
        {
          name: '鸡骨架',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '生姜',
          amount: { quantity: 30, unit: 'g' },
          note: '一块',
        },
        {
          name: '葱白',
          amount: { quantity: 40, unit: 'g' },
          note: '1 根',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '鸡肉',
          amount: { quantity: 200, unit: 'g' },
          note: '鸡胸加鸡腿',
        },
        {
          name: '葱花',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 4, unit: 'g' },
        },
        {
          name: '蛋清',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '香油',
          amount: { quantity: 4, unit: 'g' },
          note: '1 茶勺',
        },
      ],
    },
    {
      name: '每碗',
      items: [
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '榨菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '虾皮',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '紫菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蛋皮',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡皮、骨架、4 克油、1 克花椒、30 克姜和 40 克葱白熬汤。',
    '200 克鸡肉剁碎，加葱、姜泥、蛋清、5 克生抽、4 克盐、胡椒和 4 克香油，搅成馅。',
    '皮用她的馄饨皮配方，或现成的皮。包好。',
    '汤烧开下馄饨。碗底的小料她没有写克数。',
  ],
  tips: [
    '鸡皮写了 1 块；更浓才加到 2 块皮和 1 块油。',
    '馄饨皮不在这条的用量表里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_ZIBOOZFdK4',
    title: '鸡汤馄饨',
  },
};
