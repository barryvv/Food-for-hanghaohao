import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiRouJianJiao: Recipe = {
  id: 'ji-rou-jian-jiao',
  name: '鸡肉煎饺',
  category: '面食',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '约 60 个。鸡肉馅加香菜，煎的时候 12 克油和 60 克水，一共 5–6 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '饺子粉也行，两杯半多一些',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '室温水',
          amount: { quantity: 240, unit: 'g' },
          note: '不到 1 杯',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '香菜',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '鸡肉',
          amount: { quantity: 500, unit: 'g' },
          note: '鸡腿肉',
        },
        {
          name: '生抽',
          amount: { quantity: 16, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生姜泥',
          amount: { quantity: 3, unit: 'g' },
          note: '半小勺',
        },
        {
          name: '蛋白',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '葱花',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '香油',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
    {
      name: '煎',
      items: [
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
  ],
  steps: [
    '面粉、盐和 240 克水和成饺皮面团，醒一醒。',
    '鸡肉剁碎，加生抽、姜、蛋白、胡椒、五香粉、盐和香油搅上劲，再拌香菜和葱。没有鸡油时，她说可以用热油泼香葱花再拌进去。',
    '包成约 60 个。',
    '平锅放 12 克油，摆入饺子煎到下底黄，淋 60 克水，盖上，一共大约 5–6 分钟。',
  ],
  tips: [
    '鸡肉瘦，要靠 4 克香油或者鸡油才不柴。',
    '煎饺的水只有 60 克，不是半锅水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=kg6dm8535TI',
    title: '鸡肉煎饺 Chicken Dumplings',
  },
};
