import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ziJuan: Recipe = {
  id: 'zi-juan',
  name: '滋卷',
  category: '主食',
  servings: 4,
  totalMinutes: 60,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '陕西薄饼卷菜。饼皮 300 克面粉、135 克水。虾仁、鸡蛋、韭菜各有自己的油。',
  ingredientGroups: [
    {
      name: '饼皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 10, unit: 'g' },
          note: '不满 1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 135, unit: 'g' },
        },
      ],
    },
    {
      name: '虾仁',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '鸡蛋',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '韭菜',
      items: [
        {
          name: '韭菜',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '蘸水',
      items: [
        {
          name: '葱花',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '蒜泥',
          amount: { quantity: 3, unit: '瓣' },
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '芝麻',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '热油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 3, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉、10 克油、盐和 135 克水和成软面，醒后擀得很薄，烙熟。',
    '虾仁用胡椒、姜、生抽、淀粉抓匀，1 大勺油滑熟。',
    '四个鸡蛋加 1/4 小勺盐、2 大勺油炒散。韭菜加 1/8 小勺小苏打，1 大勺油炒断生。',
    '薄饼卷上三样，蘸她写的那碗汁。',
  ],
  tips: [
    '三处油不要合成一次：虾 1 大勺，蛋 2 大勺，韭菜 1 大勺。',
    '饼皮的油只有 10 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=yXQgc2BPCfY',
    title: '滋卷 菜卷',
  },
};
