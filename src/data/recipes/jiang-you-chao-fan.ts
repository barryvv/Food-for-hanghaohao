import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangYouChaoFan: Recipe = {
  id: 'jiang-you-chao-fan',
  name: '酱油炒饭',
  category: '主食',
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '她标的是 3 到 4 人。剩米饭 400 克，虾仁按中文简介 400 克。英文写成 200 克。',
  ingredientGroups: [
    {
      name: '虾仁',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 400, unit: 'g' },
          note: '英文简介写成 200 克，这里跟中文',
        },
        {
          name: '生姜泥',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '白胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
    {
      name: '炒饭',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '剩米饭',
          amount: { quantity: 400, unit: 'g' },
          note: '一大碗',
        },
        {
          name: '油',
          amount: { quantity: 15, unit: 'g' },
          note: '第一轮，1 大勺',
        },
        {
          name: '洋葱',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '青豆',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '玉米粒',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 10, unit: 'g' },
          note: '炒饭时，不到 1 大勺',
        },
        {
          name: '老抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '葱花',
          amount: { quantity: 10, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '虾仁用姜泥、2 克盐、白胡椒和 1 克淀粉抓匀。',
    '15 克油先炒洋葱、胡萝卜、青豆、玉米和另外 2 克盐，再下虾仁，盛出。',
    '鸡蛋炒散。10 克油把 400 克剩饭炒开，加 10 克老抽。',
    '倒回虾仁和蔬菜，撒 10 克葱花。',
  ],
  tips: [
    '两轮油是 15 克和 10 克，不要合成一次倒。',
    '虾仁中英文差一倍，菜谱用中文的 400 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=e_s8xMEfseo',
    title: '酱油炒饭 Soy Sauce Fried Rice',
  },
};
