import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qianCengRouBing: Recipe = {
  id: 'qian-ceng-rou-bing',
  name: '千层肉饼',
  category: '主食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '发面饼里卷一层牛肉油酥。可以连锅放进 220°C 的烤箱，每面 8–10 分钟；也可以盖上烙 15 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '温水',
          amount: { quantity: 180, unit: 'g' },
          note: '3/4 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
          note: '2 杯',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
    {
      name: '牛肉馅',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '老抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '生姜泥',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '油',
          amount: { quantity: 40, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，和面粉、盐、12 克油揉匀，发酵到松。',
    '牛肉碎加生抽、老抽、香料、淀粉、姜、盐、葱和 40 克油拌成馅。淀粉是为了吸住肉汁。',
    '面团擀开，抹上肉馅，卷起盘成饼，表面沾芝麻。',
    '两面先烙定型。然后连锅放进预热 220°C 的烤箱，每面 8–10 分钟。或者盖盖烙 15 分钟，中间翻面，最后开盖烙酥。',
  ],
  tips: [
    '肉馅只有 150 克，油有 40 克。她说肉太多出水，层会粘住。',
    '两种熟法二选一，时间不要叠加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=zsQr0SAuCHA',
    title: '千层肉饼 Thousand Layer Beef Pie',
  },
};
