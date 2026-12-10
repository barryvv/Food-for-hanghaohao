import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongShaoYangTui: Recipe = {
  id: 'hong-shao-yang-tui',
  name: '红烧小羊腿',
  category: '家常菜',
  servings: 4,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '四个小羊腿，一共 1.5 公斤，她标的是 4 人份。糖色用水两次，30 克和 60 克。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '小羊腿',
          amount: { quantity: 1500, unit: 'g' },
          note: '4 个',
        },
        {
          name: '盐',
          amount: { quantity: 18, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '腐竹',
          amount: { quantity: 60, unit: 'g' },
          note: '7–8 根',
        },
        {
          name: '红萝卜',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '花椒',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '八角',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: 'g' },
          note: '2 小段',
        },
        {
          name: '香叶',
          amount: { quantity: 1, unit: 'g' },
          note: '3–4 片',
        },
        {
          name: '小茴香',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '葱',
          amount: { quantity: 40, unit: 'g' },
          note: '3 根',
        },
        {
          name: '生姜',
          amount: { quantity: 30, unit: 'g' },
          note: '一小块',
        },
        {
          name: '大蒜',
          amount: { quantity: 30, unit: 'g' },
          note: '5 瓣',
        },
        {
          name: '油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺多一点',
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '生抽',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 8, unit: 'g' },
        },
      ],
    },
    {
      name: '糖色',
      items: [
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺，先加',
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '水',
          amount: { quantity: 60, unit: 'g' },
          note: '4 大勺，糖色好了再加',
        },
      ],
    },
  ],
  steps: [
    '羊腿抹 18 克盐。腐竹泡软。',
    '30 克水加 25 克糖熬色，再加 60 克水。放入 15 克油、豆瓣酱和羊腿。',
    '加入花椒、八角、桂皮、香叶、小茴香、葱姜蒜、30 克生抽和 8 克干辣椒，加水没过。水量她没另写。',
    '烧开后小火炖到肉软，放入胡萝卜和腐竹。',
  ],
  tips: [
    '简介开头还提到土豆、粉条，配料表里没有它们的用量，所以不写进食材。',
    '糖色的两次水是 30 克和 60 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=PoAS6vNm2e4',
    title: '红烧小羊腿 Braised Lamb Shanks',
  },
};
