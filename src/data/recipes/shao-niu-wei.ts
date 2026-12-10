import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shaoNiuWei: Recipe = {
  id: 'shao-niu-wei',
  name: '红烧牛尾',
  category: '家常菜',
  servings: 4,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1 公斤牛尾。面粉只用来薄薄拍一层，她没有写克数。萝卜一起炖。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '牛尾',
          amount: { quantity: 1000, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 1, unit: '适量' },
          note: '拍一层',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '小茴香',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '八角',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 10, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '大块',
        },
        {
          name: '生抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '老抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '胡萝卜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '白萝卜',
          amount: { quantity: 0.33, unit: '根' },
          note: '1/3 根',
        },
      ],
    },
  ],
  steps: [
    '牛尾冷水焯一下，擦干，薄薄拍一点面粉。',
    '锅里煎到上色，加葱姜、香料、干辣椒、8 克盐、生抽和老抽，加热水没过。',
    '烧开后小火炖到肉离骨。中途加入胡萝卜和白萝卜。',
    '收到汤汁能挂在肉上。用高压锅可以缩短时间，她提到这样会更快。',
  ],
  tips: [
    '生抽和老抽各 15 克，盐 8 克。面粉没有克数。',
    '炖的水量她没写死，以没过牛尾为准。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=HRa-at77s4A',
    title: '烧牛尾 Oxtail Stew',
  },
};
