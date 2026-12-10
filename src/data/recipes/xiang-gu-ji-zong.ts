import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangGuJiZong: Recipe = {
  id: 'xiang-gu-ji-zong',
  name: '香菇鸡肉粽',
  category: '主食',
  servings: 8,
  totalMinutes: 240,
  activeMinutes: 80,
  timeApproximate: true,
  difficulty: '较难',
  summary: '大约 30 个小粽。第一天泡米、泡香菇、腌鸡，第二天炒米再包，小火煮 3 小时。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '糯米',
          amount: { quantity: 1000, unit: 'g' },
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 600, unit: 'g' },
          note: '带皮',
        },
        {
          name: '小香菇',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '咸蛋黄',
          amount: { quantity: 180, unit: 'g' },
        },
        {
          name: '粽叶',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '棉线',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '腌鸡',
      items: [
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '老抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '美极鲜酱油',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺，可以不放',
          optional: true,
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '红糖',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
          note: '第二天倒进腌好的鸡肉',
        },
      ],
    },
    {
      name: '炒米',
      items: [
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '八角',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡腿脂肪',
          amount: { quantity: 1, unit: '适量' },
          note: '从鸡腿上取下来的',
        },
        {
          name: '老抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺，米下锅后再加',
        },
      ],
    },
  ],
  steps: [
    '第一天：糯米和香菇泡上。鸡腿肉用葱、姜、生抽、老抽、五香粉、胡椒和红糖腌上。美极鲜可以不放。',
    '第二天：米沥干。油、葱、姜、八角、花椒和鸡腿上的脂肪小火炒香，不要先放老抽。',
    '下糯米翻炒，再加 30 克老抽，炒 3 到 4 分钟。',
    '腌好的鸡里倒 1 大勺油。咸蛋黄切开。香菇挤干。',
    '包成约 30 个小粽，小火煮 3 小时。',
  ],
  tips: [
    '老抽在腌鸡和炒米里各一份，15 克和 30 克。',
    '包法她说和碱水红豆粽一样，只是个头小。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ALUkX6d5I1w',
    title: '肉粽 香菇鸡肉粽',
  },
};
