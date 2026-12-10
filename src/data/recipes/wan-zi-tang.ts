import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const wanZiTang: Recipe = {
  id: 'wan-zi-tang',
  name: '丸子汤',
  category: '汤羹',
  servings: 2,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一个稍大的带骨鸡腿。肉按 200 克做丸子，骨和皮熬汤。豆腐和粉丝没有用量。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '鸡腿',
          amount: { quantity: 1, unit: '个' },
          note: '带皮骨，稍大',
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '片' },
          note: '几片',
        },
      ],
    },
    {
      name: '丸子',
      items: [
        {
          name: '鸡腿肉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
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
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
    {
      name: '碗里',
      items: [
        {
          name: '豆腐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '粉丝',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 0.33, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '鸡腿去骨。骨头、皮和油加几片姜熬汤。',
    '200 克腿肉剁碎，加葱、姜泥、10 克生抽、胡椒、五香粉、1/4 小勺盐、1 大勺水、1 大勺油和 1/4 小勺淀粉，搅上劲，挤成丸子。',
    '汤里放豆腐和粉丝。丸子下进热汤，煮熟。',
    '碗里再加 1/3 小勺盐和 1/4 小勺白胡椒。',
  ],
  tips: [
    '豆腐和粉丝她没有写多少。',
    '丸子的盐和汤里的盐是两份。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OxqFpN0-sHA',
    title: '丸子汤',
  },
};
