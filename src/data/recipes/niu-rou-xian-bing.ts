import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuRouXianBing: Recipe = {
  id: 'niu-rou-xian-bing',
  name: '牛肉馅饼',
  category: '面食',
  servings: 5,
  totalMinutes: 120,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十个馅饼。饼皮是半烫面加油，馅里牛肉配土豆，烙到两面焦黄。',
  ingredientGroups: [
    {
      name: '饼皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '蓬松量约 2 又 3/4 杯',
        },
        {
          name: '开水',
          amount: { quantity: 167, unit: 'g' },
          note: '2/3 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '温水',
          amount: { quantity: 140, unit: 'g' },
          note: '半杯加 1 汤勺',
        },
        {
          name: '油',
          amount: { quantity: 27, unit: 'g' },
          note: '2 汤勺',
        },
      ],
    },
    {
      name: '馅料',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 625, unit: 'g' },
        },
        {
          name: '土豆',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '酱油',
          amount: { quantity: 30, unit: 'g' },
          note: '2 汤勺',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '生姜',
          amount: { quantity: 10, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '大葱',
          amount: { quantity: 80, unit: 'g' },
          note: '约 1 杯',
        },
        {
          name: '温水',
          amount: { quantity: 125, unit: 'g' },
          note: '半杯，拌进肉馅',
        },
      ],
    },
  ],
  steps: [
    '面粉用开水烫开，再加温水、盐和油，揉成柔软面团，盖上醒一会儿。',
    '土豆擦丝或切碎，挤掉一些水。牛肉碎加温水、酱油、盐、姜和三样粉，顺着一个方向搅上劲，再拌进葱和土豆。',
    '面团分成 10 份，包入馅，收口捏严，按成饼。',
    '平锅少油，中火烙到两面金黄、馅熟。',
  ],
  tips: [
    '饼皮的水是烫水和温水分开加的，一共 307 克，不要一次倒冷水。',
    '肉馅里的 125 克温水是打进肉里的，挤过的土豆别再带回太多水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=XRVox5pVPQU',
    title: '牛肉馅饼',
  },
};
