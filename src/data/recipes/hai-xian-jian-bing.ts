import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const haiXianJianBing: Recipe = {
  id: 'hai-xian-jian-bing',
  name: '海鲜煎饼',
  category: '主食',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '三个饼。虾仁、鱿鱼须和小扇贝先用 10 克面粉裹一下，再拌进面糊。',
  ingredientGroups: [
    {
      name: '海鲜',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '鱿鱼须',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '小扇贝',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '生姜',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '面粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺，裹海鲜',
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '1 又 1/3 杯',
        },
        {
          name: '葱',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
      ],
    },
  ],
  steps: [
    '海鲜用姜、胡椒、2 克盐和 3 克生抽抓匀，再裹 10 克干面粉。',
    '面粉、葱、泡打粉、鸡蛋、12 克油和 250 克水调成糊，轻轻拌入海鲜。',
    '分成 3 份，小火煎到两面熟、海鲜还嫩。',
  ],
  tips: [
    '海鲜要先裹干粉，否则沉底、也容易煎老。',
    '盐在海鲜里，面糊没有再加盐。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=vWJywvoTjuM',
    title: '海鲜煎饼 Seafood Pancakes',
  },
};
