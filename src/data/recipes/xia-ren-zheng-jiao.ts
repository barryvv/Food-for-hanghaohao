import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaRenZhengJiao: Recipe = {
  id: 'xia-ren-zheng-jiao',
  name: '虾仁蒸饺',
  category: '面食',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '二十五到三十个。虾仁解冻后按 400 克。鸡腿肉大约 170 克，用来给虾馅加油脂。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 180, unit: 'g' },
          note: '1 又 1/4 杯',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 30, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/3 杯',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '小虾仁',
          amount: { quantity: 400, unit: 'g' },
          note: '解冻前约 500 克',
        },
        {
          name: '生抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺，给虾',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 170, unit: 'g' },
          note: '带皮，左右',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺，给鸡肉',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '香油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生姜泥',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '葱白',
          amount: { quantity: 7, unit: 'g' },
          note: '一小段',
        },
        {
          name: '蛋清',
          amount: { quantity: 1, unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '开水烫面粉和淀粉，再加室温水和 1 克盐，揉成皮。',
    '虾仁用 10 克生抽和胡椒抓匀。鸡腿肉剁碎，加五香粉、5 克生抽、盐、香油、姜、葱白和蛋清。再和虾拌在一起。',
    '包成 25 到 30 个。开水上锅，中小火蒸 6 分钟。',
  ],
  tips: [
    '生抽 10 克在虾上，5 克在鸡肉上。',
    '蒸的时间她写死了 6 分钟。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=B0XOYIaMd4g',
    title: '虾仁蒸饺 Shrimp Dumplings',
  },
};
