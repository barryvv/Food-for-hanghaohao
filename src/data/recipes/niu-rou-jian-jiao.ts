import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuRouJianJiao: Recipe = {
  id: 'niu-rou-jian-jiao',
  name: '牛肉煎饺',
  category: '面食',
  servings: 4,
  totalMinutes: 80,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛肉 400 克，韭菜 400 克。皮是两杯面粉、3/4 杯 90°C 的水。蘸料没有用量。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '热水',
          amount: { quantity: 0.75, unit: '杯' },
          note: '约 90°C',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生姜粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '韭菜',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '大葱白',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '给韭菜',
        },
      ],
    },
    {
      name: '蘸料',
      items: [
        {
          name: '醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '90°C 的水烫面，醒到能包。',
    '一杯水加花椒和八角煮出味，放凉，和牛肉、三种粉、1 小勺盐搅上劲。',
    '韭菜用 1/4 小勺盐抓过，和半个葱白拌进肉里。',
    '包好，少油煎熟。',
  ],
  tips: [
    '两处盐分开。',
    '蘸料她只列了名字。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Db1Fx0HXY5E',
    title: '牛肉煎饺',
  },
};
