import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaYuPai: Recipe = {
  id: 'zha-yu-pai',
  name: '炸鱼排',
  category: '家常菜',
  servings: 6,
  totalMinutes: 50,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.2 公斤鱼柳。面糊里有酸奶油和一点白醋，炸出来的浆带着纹路。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '鱼柳',
          amount: { quantity: 1200, unit: 'g' },
          note: '黑线鳕或其他白鱼',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 茶勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 70, unit: 'g' },
          note: '半杯，用来拍一层',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 75, unit: 'g' },
          note: '半杯',
        },
        {
          name: '泡打粉',
          amount: { quantity: 4, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '小苏打',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '白醋',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '大蒜',
          amount: { quantity: 2, unit: 'g' },
          note: '约 1 瓣',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 茶勺',
        },
        {
          name: '酸奶油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '牛奶',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺',
        },
      ],
    },
  ],
  steps: [
    '鱼柳用 2 克盐和 1 克黑胡椒抹匀，拍上 70 克面粉。',
    '面糊的面粉、淀粉、泡打粉、小苏打、辣椒粉和 2 克盐混合。蒜压碎，加 1 克盐、白醋、酸奶油和牛奶，再和干粉搅成糊。',
    '鱼排挂糊，下热油炸到外壳起纹、里面熟透。',
  ],
  tips: [
    '盐在三个地方：鱼 2 克、面糊 2 克、蒜里 1 克，不要合成一勺。',
    '白醋只有 2 克，是让小苏打在糊里起泡。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_-JdGn3EWZQ',
    title: '炸鱼排 如何调面糊，挂浆，炸出酥脆的纹路',
  },
};
