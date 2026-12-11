import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuiZhuJiXiong: Recipe = {
  id: 'shui-zhu-ji-xiong',
  name: '水煮鸡胸肉',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '香料水煮，花生酱汁拌。',
  ingredientGroups: [
    {
      name: '煮',
      items: [
        {
          name: '鸡胸肉',
          amount: { quantity: 2, unit: '个' },
          note: '每个大约 250 克',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '花生酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '蒜',
          amount: { quantity: 1, unit: '大勺' },
          note: '末',
        },
        {
          name: '辣椒酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '鸡汤',
          amount: { quantity: 1, unit: '大勺' },
          note: '煮鸡的汤',
        },
        {
          name: '小黄瓜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.125, unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '花椒、小茴香、八角、盐和生抽煮开，放入鸡胸煮熟，泡到凉。',
    '撕成丝，拌花生酱、蒜、辣椒酱和一勺鸡汤，配黄瓜和洋葱。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=AFE1utJAOGY',
    title: '水煮鸡胸肉',
  },
};
