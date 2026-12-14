import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiFaShiYangCongTang: Recipe = {
  id: 'xi-shi-fa-shi-yang-cong-tang',
  name: '法式洋葱汤',
  category: '西餐',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '洋葱慢炒到深焦糖色，再加高汤煨。上面盖面包和芝士烤化，是又暖又撑的一碗。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '洋葱',
          amount: {
            quantity: 800,
            unit: 'g',
          },
          note: '薄片',
        },
        {
          name: '黄油',
          amount: {
            quantity: 40,
            unit: 'g',
          },
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 10,
            unit: 'ml',
          },
        },
        {
          name: '牛肉或鸡高汤',
          amount: {
            quantity: 1000,
            unit: 'ml',
          },
        },
        {
          name: '干白葡萄酒',
          amount: {
            quantity: 80,
            unit: 'ml',
          },
          optional: true,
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
          name: '百里香',
          amount: {
            quantity: 2,
            unit: '枝',
          },
          optional: true,
        },
      ],
    },
    {
      name: '顶料',
      items: [
        {
          name: '法棍',
          amount: {
            quantity: 8,
            unit: '片',
          },
          note: '略烤干',
        },
        {
          name: '格鲁耶尔或马苏里拉芝士',
          amount: {
            quantity: 100,
            unit: 'g',
          },
          note: '擦丝',
        },
      ],
    },
  ],
  steps: ['锅里黄油和橄榄油中小火，下洋葱慢慢炒 30–40 分钟，到深金色焦香，不要炒糊。', '可倒入白葡萄酒收干，再加高汤和百里香，煮 15–20 分钟，调盐胡椒。', '汤盛进耐热碗，浮一片法棍，铺厚厚芝士。', '烤箱或烤箱上火烤到芝士起泡上色，小心端上。'],
  tips: ['洋葱上色是灵魂，急不得。', '没有葡萄酒就省略，味道仍然好。', '碗要耐烤，普通碗别直接进烤箱。'],
};
