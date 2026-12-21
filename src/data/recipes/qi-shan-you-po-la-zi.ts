import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qiShanYouPoLaZi: Recipe = {
  id: 'qi-shan-you-po-la-zi',
  name: '岐山油泼辣子',
  category: '家常菜',
  servings: 8,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '辣子分次下油，醋最后点。',
  ingredientGroups: [
    {
      name: '辣子',
      items: [
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '条' },
          note: '小条',
        },
        {
          name: '草果',
          amount: { quantity: 2.5, unit: '个' },
          note: '2 个和半个，分开用',
        },
        {
          name: '姜粉',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '丁香',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香叶',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '陕西辣面',
          amount: { quantity: 0.75, unit: '杯' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '芝麻',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '镇江香醋',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '菜籽油',
          amount: { quantity: 2, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '香料按受热程度分几次下到油里，油温一次比一次低。',
    '辣面、芝麻拌进去。',
    '醋最后点，这一步她说是精华。',
  ],
  tips: [
    '这是岐山擀面皮系列的第一段。小勺对应茶匙，大勺对应汤匙。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=poa-ULdvZSo',
    title: '陕西西安凉皮--岐山擀面皮之油泼辣子（1）',
  },
};
