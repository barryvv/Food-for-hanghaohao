import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuiJingNiuRou: Recipe = {
  id: 'shui-jing-niu-rou',
  name: '水晶牛肉冻',
  category: '凉菜',
  servings: 6,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两条牛腱加一条蹄筋。香料按勺和片。煮汤的水她没写毫升，冻是用煮出来的汤凝的。',
  ingredientGroups: [
    {
      name: '腌肉',
      items: [
        {
          name: '牛腱肉',
          amount: { quantity: 2, unit: '条' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '蹄筋',
          amount: { quantity: 1, unit: '条' },
        },
      ],
    },
    {
      name: '炖',
      items: [
        {
          name: '小茴香',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '白芷',
          amount: { quantity: 1, unit: '片' },
        },
        {
          name: '香叶',
          amount: { quantity: 1, unit: '片' },
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '小段' },
        },
        {
          name: '山奈',
          amount: { quantity: 1, unit: '小片' },
        },
        {
          name: '丁香',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '美极鲜酱油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '老抽',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写毫升',
        },
      ],
    },
  ],
  steps: [
    '牛腱用 1 小勺盐、1/4 小勺小苏打和 2 大勺生抽抓匀。蹄筋洗净。',
    '香料、葱姜和其余调味放进锅，加水没过肉和蹄筋。水量没写死。',
    '小火炖到肉软、汤浓。',
    '肉撕开或切片，连汤倒进容器，冷藏到凝成冻。',
  ],
  tips: [
    '生抽腌的时候 2 大勺，炖的时候另有 1 大勺。',
    '山奈按中文是 1 小片。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=0FouGA9yJqQ',
    title: '水晶牛肉冻',
  },
};
