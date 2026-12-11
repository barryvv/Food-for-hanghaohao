import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const taoSu: Recipe = {
  id: 'tao-su',
  name: '桃酥',
  category: '烘焙',
  servings: 8,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '米粉桃酥，不靠面筋。',
  ingredientGroups: [
    {
      name: '一份',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '粘米粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 85, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '苏打粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
    {
      name: '核桃那一份',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '白糖',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '红糖',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '黑糖',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '黄油',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '粘米粉',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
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
          name: '熟核桃仁',
          amount: { quantity: 40, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '选一套：鸡蛋、米粉、糖、油和泡打粉揉成团。',
    '分成小团，压扁烤到裂开。',
  ],
  tips: [
    '简介里有两套配方，核桃那套做成了可选。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=d6IrY-R59Vk',
    title: '桃酥',
  },
};
