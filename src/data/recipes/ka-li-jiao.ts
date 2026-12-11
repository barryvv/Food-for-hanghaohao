import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaLiJiao: Recipe = {
  id: 'ka-li-jiao',
  name: '咖喱角',
  category: '家常菜',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '较难',
  summary: '大约 24 个。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '孜然',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 105, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '土豆',
          amount: { quantity: 2, unit: '个' },
          note: '大约 500 克',
        },
        {
          name: '青豆',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '孜然',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香菜籽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
        },
      ],
    },
    {
      name: '蘸料',
      items: [
        {
          name: '香菜',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '薄荷叶',
          amount: { quantity: [7, 8], unit: '片' },
        },
        {
          name: '青椒',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '青柠',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: [2, 3], unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '她写了 1/4，没写单位',
        },
      ],
    },
  ],
  steps: [
    '两种面粉加油、孜然、盐和水揉成油酥皮。',
    '土豆压碎，和青豆、洋葱、蒜、香料炒成馅。',
    '包成三角，炸脆。蘸料把香菜、薄荷、青椒和青柠打碎。',
  ],
  tips: [
    '蘸料的盐她只写了 1/4，没有单位，这里按适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=-P_FI0g5pdw',
    title: '咖喱角',
  },
};
