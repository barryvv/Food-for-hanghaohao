import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiDanGuanBing2: Recipe = {
  id: 'ji-dan-guan-bing-2',
  name: '土豆鸡蛋灌饼',
  category: '面食',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '七八个。面是杜兰粉和中筋粉各 200 克、水 260 克。土豆两个没有克数。蛋液调料没有用量。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '杜兰面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '可用全麦代替，也可以不放',
          optional: true,
        },
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 260, unit: 'g' },
        },
      ],
    },
    {
      name: '土豆馅',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '帕玛森奶酪',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
    {
      name: '蛋液',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '青椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉和 260 克水和成团。杜兰粉可以不放。',
    '两个土豆压成泥，拌半杯帕玛森和 1/4 杯油，抹进饼里做层。',
    '烙到鼓泡，灌入一个鸡蛋和那些没写用量的粉。',
  ],
  tips: [
    '分层用的是土豆泥，不是油酥。',
    '蛋液里的辣椒、孜然、盐没有数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=4de35XN-XdU',
    title: '鸡蛋灌饼 2.0',
  },
};
