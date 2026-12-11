import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuiJianBao: Recipe = {
  id: 'shui-jian-bao',
  name: '水煎包',
  category: '面食',
  servings: 8,
  totalMinutes: 150,
  activeMinutes: 80,
  timeApproximate: true,
  difficulty: '中等',
  summary: '约 60 个。牛肉馅里有红薯粉条和唐芹，锅里用薄薄的淀粉水煎出底。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '温水',
          amount: { quantity: 375, unit: 'g' },
          note: '1.5 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 6, unit: 'g' },
          note: '1.5 茶勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 600, unit: 'g' },
          note: '蓬松量约 4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
      ],
    },
    {
      name: '馅料',
      items: [
        {
          name: '瘦牛肉碎',
          amount: { quantity: 350, unit: 'g' },
        },
        {
          name: '红薯粉条',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '唐芹',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 30, unit: 'g' },
          note: '2 根',
        },
        {
          name: '生姜',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 汤勺',
        },
        {
          name: '温水',
          amount: { quantity: 125, unit: 'g' },
          note: '半杯',
        },
      ],
    },
    {
      name: '面糊水',
      items: [
        {
          name: '水',
          amount: { quantity: 80, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 4, unit: 'g' },
          note: '1.5 茶勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，和面粉、盐揉成团，发酵到变大。',
    '粉条泡软切碎。牛肉加温水搅上劲，再放鸡蛋、葱姜、芹菜、粉条和调味，拌匀。',
    '面团分成约 60 份，包成剂子，收口朝下摆进锅。',
    '4 克玉米淀粉化进 80 克水，淋进锅里，盖上煎到收汁、底部焦香。',
  ],
  tips: [
    '面糊水只有 4 克淀粉。多了底会糊成一块厚皮。',
    '牛肉是瘦的，125 克温水要打进肉里，馅才不柴。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=IHYfHfDWvtY',
    title: '水煎包',
  },
};
