import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congBaoYangRou: Recipe = {
  id: 'cong-bao-yang-rou',
  name: '葱爆羊肉',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '羊腿片用小苏打和水抓嫩。',
  ingredientGroups: [
    {
      name: '肉',
      items: [
        {
          name: '羊腿肉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
    {
      name: '炒',
      items: [
        {
          name: '油',
          amount: { quantity: 0.3333, unit: '杯' },
        },
        {
          name: '大葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '羊肉片加小苏打、盐和水抓匀，再加老抽和淀粉。',
    '油把大葱炸到焦黄，捞出。',
    '大火把肉爆熟，下生抽、水、胡椒、淀粉和葱。',
  ],
  tips: [
    '爆炒不到一分钟。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Etf9zxVjhKM',
    title: '葱爆羊肉',
  },
};
