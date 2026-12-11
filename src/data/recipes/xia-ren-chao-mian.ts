import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaRenChaoMian: Recipe = {
  id: 'xia-ren-chao-mian',
  name: '虾仁炒面',
  category: '主食',
  servings: 3,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '碱水面配虾仁。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 340, unit: 'g' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '可以不放',
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '适量' },
          note: '防粘',
        },
      ],
    },
    {
      name: '虾',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
    {
      name: '菜',
      items: [
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: [4, 5], unit: '根' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蒜',
          amount: { quantity: [4, 5], unit: '瓣' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、碱、盐和水揉成面，擀开切条，煮熟过油。',
    '虾仁加盐、胡椒和淀粉抓匀滑熟。',
    '洋葱、葱、蒜和辣椒炒香，下面条和虾翻匀。',
  ],
  tips: [
    '碱可以不放。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=MFc9NFO-_5c',
    title: '炒面 Stir Fry Noodles',
  },
};
