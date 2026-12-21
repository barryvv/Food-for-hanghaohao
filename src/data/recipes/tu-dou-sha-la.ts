import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouShaLa: Recipe = {
  id: 'tu-dou-sha-la',
  name: '土豆沙拉',
  category: '凉菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '土豆、胡萝卜、黄瓜和苹果拌沙拉。',
  ingredientGroups: [
    {
      name: '菜',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: [4, 5], unit: '个' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 1, unit: '根' },
          note: '小根',
        },
        {
          name: '小黄瓜',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.25, unit: '个' },
        },
        {
          name: '苹果',
          amount: { quantity: 0.25, unit: '个' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
      ],
    },
    {
      name: '酱',
      items: [
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '美乃滋',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '和黑胡椒再调',
        },
      ],
    },
  ],
  steps: [
    '土豆、胡萝卜和鸡蛋煮熟切块，黄瓜、洋葱和苹果切小。',
    '加美乃滋和盐拌匀。',
  ],
  tips: [
    '盐和黑胡椒最后适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=f8JMjTNDqrY',
    title: '土豆沙拉',
  },
};
