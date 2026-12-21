import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shaoQieZi: Recipe = {
  id: 'shao-qie-zi',
  name: '烧茄子',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两根茄子。炸油她写了 1.5 杯。辣椒和洋葱没有用量。收汁的盐只有 1 克。',
  ingredientGroups: [
    {
      name: '茄子',
      items: [
        {
          name: '茄子',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '1/4 小勺，先抹',
        },
        {
          name: '油',
          amount: { quantity: 1.5, unit: '杯' },
          note: '用来炸',
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 7, unit: '瓣' },
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '绿辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '洋葱',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '淀粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '醋',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
  ],
  steps: [
    '茄子切条，撒 3 克盐，挤掉一点水。',
    '用 1.5 杯油炸到外表定型，捞出沥油。油不用全部喝进去。',
    '留底油炒香 7 瓣蒜、辣椒和洋葱，加豆瓣酱。',
    '2 克淀粉和 30 克水化开，连醋、糖、1 克盐和茄子一起收到亮汁。',
  ],
  tips: [
    '先抹的 3 克盐和收汁的 1 克盐是两次。',
    '辣椒和洋葱她写适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=A9cge3T2Fkg',
    title: '烧茄子 Eggplant Stir Fry',
  },
};
