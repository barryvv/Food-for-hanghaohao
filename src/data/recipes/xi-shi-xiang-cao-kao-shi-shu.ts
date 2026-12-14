import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiXiangCaoKaoShiShu: Recipe = {
  id: 'xi-shi-xiang-cao-kao-shi-shu',
  name: '香草烤时蔬',
  category: '西餐',
  servings: 4,
  totalMinutes: 45,
  activeMinutes: 15,
  difficulty: '简单',
  summary: '时令蔬菜拌橄榄油和香草，高温烤到边焦里软。配烤肉，或自己当一盘素食主菜。',
  ingredientGroups: [
    {
      name: '蔬菜',
      items: [
        {
          name: '西葫芦',
          amount: {
            quantity: 200,
            unit: 'g',
          },
          note: '厚片',
        },
        {
          name: '甜椒',
          amount: {
            quantity: 200,
            unit: 'g',
          },
          note: '切块',
        },
        {
          name: '红洋葱',
          amount: {
            quantity: 150,
            unit: 'g',
          },
          note: '切瓣',
        },
        {
          name: '樱桃番茄',
          amount: {
            quantity: 150,
            unit: 'g',
          },
        },
        {
          name: '西兰花或花椰菜',
          amount: {
            quantity: 200,
            unit: 'g',
          },
          note: '小朵',
        },
      ],
    },
    {
      name: '调味',
      items: [
        {
          name: '橄榄油',
          amount: {
            quantity: 40,
            unit: 'ml',
          },
        },
        {
          name: '大蒜',
          amount: {
            quantity: 3,
            unit: '瓣',
          },
          note: '切片',
        },
        {
          name: '盐',
          amount: {
            quantity: 5,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 1,
            unit: 'g',
          },
        },
        {
          name: '迷迭香或百里香',
          amount: {
            quantity: 2,
            unit: '枝',
          },
        },
        {
          name: '柠檬汁',
          amount: {
            quantity: 10,
            unit: 'ml',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['烤箱 220°C 预热。蔬菜尽量大小均匀，和油、蒜、盐、胡椒、香草拌匀。', '铺在烤盘上，留出空隙，不要堆成一坨。', '烤 25–30 分钟，中途翻一次，到边焦软熟。', '出炉可淋柠檬汁，趁热上。'],
  tips: ['烤盘太挤会蒸而不是烤，分两盘更好。', '根茎类多就先多烤几分钟，再加番茄。', '剩菜第二天拌意面也很好吃。'],
};
