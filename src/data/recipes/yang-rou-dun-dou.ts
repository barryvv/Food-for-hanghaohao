import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yangRouDunDou: Recipe = {
  id: 'yang-rou-dun-dou',
  name: '羊肉炖豆',
  category: '家常菜',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '羊腿肉炖白腰豆。',
  ingredientGroups: [
    {
      name: '炖',
      items: [
        {
          name: '白腰豆',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '羊腿肉',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
          note: '简介写成「羊」，和后面的小苏打是一组',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '西红柿',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '生姜',
          amount: { quantity: 2, unit: '块' },
          note: '小块',
        },
        {
          name: '香叶',
          amount: { quantity: 4, unit: '片' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '大蒜',
          amount: { quantity: 4, unit: '瓣' },
        },
        {
          name: '白胡椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: [1, 2], unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '豆子提前泡。羊肉用半小勺盐和小苏打抓一下。',
    '羊肉和豆子、西红柿、姜、香叶、洋葱、蒜、白胡椒一起炖，盐再放 1 到 2 小勺。',
  ],
  tips: [
    '简介有一行写成「羊：1/2 小勺」，和后面的小苏打放在一起，按盐记。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=j7BZ4qmxgOE',
    title: '羊肉炖豆',
  },
};
