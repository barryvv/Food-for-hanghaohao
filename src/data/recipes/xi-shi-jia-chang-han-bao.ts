import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiJiaChangHanBao: Recipe = {
  id: 'xi-shi-jia-chang-han-bao',
  name: '家常牛肉汉堡',
  category: '西餐',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  difficulty: '简单',
  summary: '牛肉饼少搅多压，煎出焦壳，配芝士和脆生菜。比外卖干净，也更好控制熟度。',
  ingredientGroups: [
    {
      name: '肉饼',
      items: [
        {
          name: '牛绞肉',
          amount: {
            quantity: 300,
            unit: 'g',
          },
          note: '肥瘦约 8:2',
        },
        {
          name: '盐',
          amount: {
            quantity: 4,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 2,
            unit: 'g',
          },
        },
        {
          name: '洋葱',
          amount: {
            quantity: 40,
            unit: 'g',
          },
          optional: true,
          note: '切末',
        },
      ],
    },
    {
      name: '组装',
      items: [
        {
          name: '汉堡胚',
          amount: {
            quantity: 2,
            unit: '个',
          },
        },
        {
          name: '芝士片',
          amount: {
            quantity: 2,
            unit: '片',
          },
        },
        {
          name: '生菜',
          amount: {
            quantity: 40,
            unit: 'g',
          },
        },
        {
          name: '番茄',
          amount: {
            quantity: 1,
            unit: '个',
          },
          note: '切片',
        },
        {
          name: '黄油',
          amount: {
            quantity: 10,
            unit: 'g',
          },
          note: '烤胚',
        },
        {
          name: '蛋黄酱或芥末',
          amount: {
            quantity: 20,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['绞肉加盐胡椒（可加洋葱末）轻轻抓匀，分成两份，压成中间略薄的饼。', '热锅少油，肉饼下锅，每面约 3–4 分钟。快熟时盖上芝士片焖化。', '汉堡胚抹黄油烤香。涂酱，铺生菜、肉饼、番茄，盖上。'],
  tips: ['肉别揉得太使劲，饼才会嫩。', '中间压薄一点，煎的时候鼓起来刚好。', '喜欢全熟就多煎一分钟，但汁会少一些。'],
};
