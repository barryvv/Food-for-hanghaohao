import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongShuShuTiao: Recipe = {
  id: 'hong-shu-shu-tiao',
  name: '红薯薯条',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一根地瓜，两次油温。',
  ingredientGroups: [
    {
      name: '薯条',
      items: [
        {
          name: '地瓜',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '面粉',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '苏打粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '白醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '适量' },
          note: '末',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '地瓜切条。面粉、淀粉、泡打粉和苏打调成粉，醋和水调成醋水。',
    '先用 170 到 180 度炸定型，再用 190 到 200 度炸脆。',
    '香菜、蒜末、盐、辣椒粉和孜然适量撒。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=GX-NHvWCH_M',
    title: '红薯薯条',
  },
};
