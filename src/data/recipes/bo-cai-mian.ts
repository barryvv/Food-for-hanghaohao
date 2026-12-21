import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const boCaiMian: Recipe = {
  id: 'bo-cai-mian',
  name: '菠菜面',
  category: '面食',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '三四个人。菠菜和进面条，过凉后蘸蒜醋汁。汁的克数她写全了。',
  ingredientGroups: [
    {
      name: '面条',
      items: [
        {
          name: '菠菜',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
    {
      name: '蒜汁',
      items: [
        {
          name: '葱',
          amount: { quantity: 4, unit: '根' },
        },
        {
          name: '大蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '油',
          amount: { quantity: 30, unit: 'g' },
          note: '2.5 大勺，烧热',
        },
        {
          name: '香醋',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '1/8 杯',
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '香油',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
  ],
  steps: [
    '菠菜烫软，挤干剁碎，和面粉、2 克盐揉成面团。醒后擀薄切条。',
    '葱蒜切末，和辣椒粉、盐、糖放在碗里。30 克油烧热泼上，再加香醋、生抽、水和香油。',
    '面条煮熟，过凉，蘸着蒜汁吃。',
  ],
  tips: [
    '面里的 2 克盐和汁里的 2 克盐是两份。',
    '她说这碗面适合从冰水里捞出来蘸着吃，不是浇热汤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=9XJZQzthrgA',
    title: '菠菜面 / 蒜蘸面 Spinach Noodles with Garlic Sauce',
  },
};
