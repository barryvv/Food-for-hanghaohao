import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanCaiChaoFan: Recipe = {
  id: 'suan-cai-chao-fan',
  name: '酸菜炒饭',
  category: '主食',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '泡菜炒隔夜饭。',
  ingredientGroups: [
    {
      name: '泡菜',
      items: [
        {
          name: '莲花白',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 1300, unit: 'g' },
          note: '看容器',
        },
        {
          name: '盐',
          amount: { quantity: 32, unit: 'g' },
          note: '大约是水的 2.5% 到 3%',
        },
      ],
    },
    {
      name: '炒',
      items: [
        {
          name: '剩米饭',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '泡菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '青椒',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '红椒',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.25, unit: '个' },
        },
        {
          name: '蒜',
          amount: { quantity: 3, unit: '瓣' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '白菜按盐水泡成酸菜。',
    '隔夜饭炒散，下泡菜、青红椒、洋葱、蒜和鸡蛋，用豆瓣、孜然和老抽调味。',
  ],
  tips: [
    '米饭和泡菜她写适量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=8Fg83QQi-0o',
    title: '酸菜炒米',
  },
};
