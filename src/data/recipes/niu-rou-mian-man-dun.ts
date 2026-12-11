import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuRouMianManDun: Recipe = {
  id: 'niu-rou-mian-man-dun',
  name: '牛肉面',
  category: '主食',
  servings: 6,
  totalMinutes: 300,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '慢炖锅大约 5 小时，6 人份。',
  ingredientGroups: [
    {
      name: '炖',
      items: [
        {
          name: '牛腱',
          amount: { quantity: [2, 3], unit: '磅' },
          note: '大约',
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '姜',
          amount: { quantity: 5, unit: '片' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '丁香',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1.5, unit: '小勺' },
          note: '可以再加',
        },
      ],
    },
    {
      name: '碗',
      items: [
        {
          name: '粗面条',
          amount: { quantity: 1, unit: '磅' },
        },
        {
          name: '小白菜',
          amount: { quantity: 1, unit: '小把' },
        },
      ],
    },
  ],
  steps: [
    '慢炖锅放半锅冷水，除了面条和小白菜，其余都放进去。',
    '慢炖档大约 5 小时。可以先试 3 小时，看肉软不软。',
    '另起锅煮面条 3 分钟，再下一分钟小白菜。盛出来浇牛肉和汤。',
  ],
  tips: [
    '用量在英文列表里。小勺对应茶匙，大勺对应汤匙。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=KBMoAVdPv2U',
    title: 'Beef Noodle Soup',
  },
};
