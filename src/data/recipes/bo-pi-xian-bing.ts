import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const boPiXianBing: Recipe = {
  id: 'bo-pi-xian-bing',
  name: '薄皮馅饼',
  category: '面食',
  servings: 3,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六张。面团隔夜醒。粉条、韭菜和牛肉的用量是齐的。',
  ingredientGroups: [
    {
      name: '面皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 350, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 210, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '粉条',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '韭菜',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '牛肉碎',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉、1 大勺油揉匀，冷藏隔夜。',
    '粉条泡软。牛肉加酱油、三种粉、盐、香油和 1 大勺油，再拌韭菜和粉条。',
    '分成 6 份，包好后擀薄，不要擀破。',
    '平底锅烙熟。',
  ],
  tips: [
    '隔夜是为了筋放松，皮才擀得薄还不破。',
    '面团也可以在冰箱放一两天。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=kko5x0P0Cbg',
    title: '薄皮馅饼 Stuffed Flatbread',
  },
};
