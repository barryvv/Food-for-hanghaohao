import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangMian: Recipe = {
  id: 'liang-mian',
  name: '凉面',
  category: '面食',
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四碗。浇头的油、花椒、辣椒、酱油都按勺。热水和面条是「热水」和「一包」，黄瓜那些没有用量。',
  ingredientGroups: [
    {
      name: '浇头',
      items: [
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '辣椒',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '葱白',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '蒜末',
          amount: { quantity: 4, unit: '瓣' },
        },
        {
          name: '热水',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写毫升',
        },
        {
          name: '生抽',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '熟花生',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '花生酱',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '调花生酱',
        },
        {
          name: '水',
          amount: { quantity: 0.5, unit: '杯' },
          note: '左右，分次加进花生酱',
        },
      ],
    },
    {
      name: '面和配菜',
      items: [
        {
          name: '面条',
          amount: { quantity: 1, unit: '包' },
        },
        {
          name: '黄瓜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '煮鸡蛋',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '3 大勺油泼香 2 小勺花椒和 2 大勺辣椒，放入葱白和蒜。加热水。',
    '加 3 大勺生抽、1 大勺醋、1 大勺糖、半小勺香油和半小勺盐。',
    '花生酱用半杯水、分次加开，再加 1/8 小勺盐，拌进半杯熟花生。',
    '面条煮熟过凉，浇上汤，配黄瓜、香菜、葱花、辣椒油和煮蛋。',
  ],
  tips: [
    '盐有两处：汤里半小勺，花生酱里 1/8 小勺。',
    '面条只写了一包。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YfMyBAQWYcI',
    title: '凉面 Cold Noodles',
  },
};
