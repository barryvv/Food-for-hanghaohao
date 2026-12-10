import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shaoJi: Recipe = {
  id: 'shao-ji',
  name: '烧鸡',
  category: '家常菜',
  servings: 4,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一只 1 到 1.5 公斤的三黄鸡。先用 2 公斤盐水腌，再换一锅约 2 公斤的香料水煮。',
  ingredientGroups: [
    {
      name: '鸡',
      items: [
        {
          name: '三黄鸡',
          amount: { quantity: [1000, 1500], unit: 'g' },
          note: '一只',
        },
      ],
    },
    {
      name: '盐水',
      items: [
        {
          name: '水',
          amount: { quantity: 2000, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 120, unit: 'g' },
          note: '或按水重的 6%',
        },
        {
          name: '花椒',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '大料',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
      ],
    },
    {
      name: '煮鸡',
      items: [
        {
          name: '凉水',
          amount: { quantity: 2000, unit: 'g' },
          note: '左右',
        },
        {
          name: '洋葱',
          amount: { quantity: 40, unit: 'g' },
          note: '1/4 个',
        },
        {
          name: '生姜',
          amount: { quantity: 40, unit: 'g' },
          note: '一大块',
        },
        {
          name: '花椒',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '大料',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '桂皮',
          amount: { quantity: 7, unit: 'g' },
          note: '1 个',
        },
        {
          name: '草果',
          amount: { quantity: 5, unit: 'g' },
          note: '1 个',
        },
        {
          name: '小茴香',
          amount: { quantity: 3, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '香叶',
          amount: { quantity: 1, unit: 'g' },
          note: '3 片',
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: 'g' },
          note: '2 个',
        },
        {
          name: '丁香',
          amount: { quantity: 1, unit: 'g' },
          note: '5 个',
        },
        {
          name: '老抽',
          amount: { quantity: 85, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 茶勺',
        },
      ],
    },
  ],
  steps: [
    '2 公斤水加 120 克盐、3 克花椒和 3 克大料，放凉后把鸡腌入味，捞出。',
    '另取约 2 公斤凉水，放入洋葱、姜和全部香料、85 克老抽、8 克盐。',
    '鸡放进去，煮到熟透、汤色挂上鸡皮。她这条是免油炸的水煮。',
  ],
  tips: [
    '盐水的 120 克盐和煮鸡的 8 克盐是两锅，不要合成一锅。',
    '盐水若不用 2 公斤水，盐按水重的 6% 重算。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OjfdhlW4aIk',
    title: '烧鸡 免油炸 水煮三黄鸡的技巧',
  },
};
