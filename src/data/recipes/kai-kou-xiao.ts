import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaiKouXiao: Recipe = {
  id: 'kai-kou-xiao',
  name: '开口笑',
  category: '甜品',
  servings: 8,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '三十个。要炸裂开口。小苏打不到 1 克。牛奶 90 克，还可以再加两小勺。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
          note: '蓬松量 2 杯',
        },
        {
          name: '植物油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '糖',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 56, unit: 'g' },
          note: '1 个',
        },
        {
          name: '牛奶',
          amount: { quantity: 90, unit: 'g' },
          note: '1/3 杯，可再加 2 小勺',
        },
      ],
    },
    {
      name: '外皮',
      items: [
        {
          name: '芝麻',
          amount: { quantity: 0.5, unit: '杯' },
          note: '或适量',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '炸',
        },
      ],
    },
  ],
  steps: [
    '油、糖、泡打粉、小苏打、盐、鸡蛋和牛奶拌匀，再和面粉。',
    '分成约 30 个，滚上芝麻。',
    '下温油，炸到裂开口、芝麻金黄。',
  ],
  tips: [
    '和麻团相反，这个要裂开。',
    '牛奶 90 克是起点。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=RIqIo6_LMAc',
    title: '开口笑 Sesame Smiley',
  },
};
