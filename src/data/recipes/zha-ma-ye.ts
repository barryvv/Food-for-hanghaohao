import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaMaYe: Recipe = {
  id: 'zha-ma-ye',
  name: '炸麻叶',
  category: '面食',
  servings: 6,
  totalMinutes: 180,
  activeMinutes: 90,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约三大盘。面要醒一个半小时，操作也要一个半小时。黑芝麻和在面里。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '蓬松量约 2 又 3/4 杯',
        },
        {
          name: '油',
          amount: { quantity: 36, unit: 'g' },
          note: '3 汤勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '黑芝麻',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '水',
          amount: { quantity: 140, unit: 'g' },
          note: '半杯加 1 汤勺',
        },
        {
          name: '炸油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、油、鸡蛋、盐、黑芝麻和水揉成团，盖上醒一个半小时。',
    '擀薄，切成片，按想要的花样剪口、翻花。',
    '油热后分批炸到金黄酥脆，捞出沥油。',
  ],
  tips: [
    '她写醒面和操作各一个半小时，赶时间面皮会缩回去。',
    '芝麻只有 3 克，是和进面里的，不是裹在外面的一层。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=e9vpCrCtYIQ',
    title: '炸麻叶 / 排叉  几种传统的翻花手法',
  },
};
