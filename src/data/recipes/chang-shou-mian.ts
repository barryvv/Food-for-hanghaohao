import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const changShouMian: Recipe = {
  id: 'chang-shou-mian',
  name: '长寿面',
  category: '面食',
  servings: 2,
  totalMinutes: 60,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '碱水面，细，配荷包蛋。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 85, unit: 'g' },
        },
      ],
    },
    {
      name: '浇头',
      items: [
        {
          name: '虾皮',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '紫菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '榨菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '酱油',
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
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '适量' },
          note: '荷包蛋',
        },
      ],
    },
  ],
  steps: [
    '面粉、碱、盐和水揉成面团，醒透后擀薄切细。',
    '面条煮熟，浇头和荷包蛋按自己的量加。',
  ],
  tips: [
    '浇头她只列了名字，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=8r2DWmbe358',
    title: '薄如纸 细如丝 手工长寿面',
  },
};
