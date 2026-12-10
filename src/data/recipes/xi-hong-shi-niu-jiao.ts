import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiHongShiNiuJiao: Recipe = {
  id: 'xi-hong-shi-niu-jiao',
  name: '西红柿牛肉水饺',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛肉碎 500 克，配一个大西红柿或两个小的。皮是 2.5 杯面粉、1 杯凉水。蘸酱没有用量。',
  ingredientGroups: [
    {
      name: '馅',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '西红柿',
          amount: { quantity: 1, unit: '个' },
          note: '大的；或两个小的',
          alternative: {
            name: '小西红柿',
            amount: { quantity: 2, unit: '个' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '姜粉',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '唐芹',
          amount: { quantity: 1, unit: '把' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
      ],
    },
    {
      name: '饺子皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2.5, unit: '杯' },
        },
        {
          name: '凉水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '蘸酱',
      items: [
        {
          name: '酱油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒油',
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
    '凉水和面粉揉成饺皮面团，盖上醒一会儿。',
    '西红柿切碎。牛肉碎加盐、花椒粉、五香粉、姜粉搅上劲，再拌进西红柿、唐芹和葱。',
    '擀皮，包好，水开后煮到浮起。',
    '蘸酱用酱油、醋、香油、辣椒油和葱花，分量她没写。',
  ],
  tips: [
    '三种粉都是半茶勺，来自中文简介。',
    '皮只有杯量，没有克数，就按 2.5 杯面粉和 1 杯凉水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Jcn-gbF7JyU',
    title: '饺子  西红柿牛肉馅',
  },
};
