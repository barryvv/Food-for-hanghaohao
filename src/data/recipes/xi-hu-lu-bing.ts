import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiHuLuBing: Recipe = {
  id: 'xi-hu-lu-bing',
  name: '西葫芦饼',
  category: '主食',
  servings: 3,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '七八个。三个西葫芦约 400 克，挤干水后再和 3 个鸡蛋、50 克面粉。没有泡打粉。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '西葫芦',
          amount: { quantity: 400, unit: 'g' },
          note: '约 3 个',
        },
        {
          name: '盐',
          amount: { quantity: 6, unit: 'g' },
          note: '3/4 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 50, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '新鲜辣椒',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '西葫芦擦丝，加 6 克盐抓出汁，挤干。',
    '拌入鸡蛋、胡椒、面粉和辣椒。',
    '小火摊成 7 到 8 张，两面煎熟，撒芝麻。',
  ],
  tips: [
    '水挤干之后，蓬松靠鸡蛋，不靠泡打粉。',
    '芝麻没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=HFJLdRA8qRw',
    title: '西葫芦饼 Zucchini Pancakes',
  },
};
