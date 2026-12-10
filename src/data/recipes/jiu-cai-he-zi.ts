import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiuCaiHeZi: Recipe = {
  id: 'jiu-cai-he-zi',
  name: '韭菜盒子',
  category: '面食',
  servings: 3,
  totalMinutes: 80,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六个盒子。半烫面加极少酵母，馅是韭菜、炒蛋和粉丝。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 225, unit: 'g' },
          note: '1.5 杯',
        },
        {
          name: '开水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 75, unit: 'g' },
          note: '1/4 杯加 1 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '没有酵母可用泡打粉代替',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '韭菜',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺，打进鸡蛋',
        },
        {
          name: '粉丝',
          amount: { quantity: 75, unit: 'g' },
          note: '约 2 小捆',
        },
        {
          name: '香油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '蚝油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生姜泥',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '比 1/2 小勺少一点',
        },
      ],
    },
  ],
  steps: [
    '面粉用开水烫开，再加室温水、酵母、油和 1 克盐，揉匀醒一会儿。',
    '鸡蛋加 2 克盐打散，炒散盛出。粉丝泡软切碎。韭菜切段，挤掉一点水。',
    '韭菜、鸡蛋、粉丝、香油、蚝油、姜、胡椒、五香粉和 3 克盐拌匀。',
    '面团分成 6 份，包成盒子，烙到两面金黄。',
  ],
  tips: [
    '酵母只有 1/8 小勺，不是为了发成包子。没有就用泡打粉。',
    '鸡蛋里的 2 克盐和馅里的 3 克盐是分开的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YhOq_9fHdIY',
    title: '韭菜盒子',
  },
};
