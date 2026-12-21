import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanDouRouMo: Recipe = {
  id: 'suan-dou-rou-mo',
  name: '酸豆肉末',
  category: '家常菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '酸豇豆炒鸡腿肉末。',
  ingredientGroups: [
    {
      name: '腌酸豆角',
      items: [
        {
          name: '新鲜豇豆',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '红萝卜',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '小把' },
          note: '或干辣椒',
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '适量' },
          note: '几片',
        },
        {
          name: '水',
          amount: { quantity: 750, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 23, unit: 'g' },
          note: '盐水大约 3%',
        },
      ],
    },
    {
      name: '炒',
      items: [
        {
          name: '酸豆角',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '片' },
          note: '或泡姜',
        },
        {
          name: '蒜',
          amount: { quantity: 2, unit: '瓣' },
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
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
          note: '腌肉',
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '炒菜',
        },
      ],
    },
  ],
  steps: [
    '豇豆和配菜按盐水腌到酸。',
    '鸡腿肉加胡椒、五香粉、生抽、老抽、淀粉和油抓匀。',
    '干辣椒和豆瓣炒香，下肉末和酸豆角炒熟。',
  ],
  tips: [
    '泡菜盐她建议用海盐或泡菜盐，普通盐也能做成。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YBPZ4xM4rj8',
    title: '酸豆肉末',
  },
};
