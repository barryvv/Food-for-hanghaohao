import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiYingShiChaoDan: Recipe = {
  id: 'xi-shi-ying-shi-chao-dan',
  name: '英式炒蛋',
  category: '西餐',
  servings: 2,
  totalMinutes: 10,
  activeMinutes: 10,
  difficulty: '简单',
  summary: '小火、不停搅，蛋还湿润就离火。配烤面包和一点黄油，早餐十分钟搞定。',
  ingredientGroups: [
    {
      name: '蛋',
      items: [
        {
          name: '鸡蛋',
          amount: {
            quantity: 4,
            unit: '个',
          },
        },
        {
          name: '黄油',
          amount: {
            quantity: 20,
            unit: 'g',
          },
        },
        {
          name: '盐',
          amount: {
            quantity: 2,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 0.5,
            unit: 'g',
          },
          optional: true,
        },
        {
          name: '淡奶油或牛奶',
          amount: {
            quantity: 15,
            unit: 'ml',
          },
          optional: true,
        },
      ],
    },
    {
      name: '配',
      items: [
        {
          name: '吐司',
          amount: {
            quantity: 2,
            unit: '片',
          },
        },
      ],
    },
  ],
  steps: ['鸡蛋打散，可加一小勺奶油，先不放盐。', '小锅中火融化黄油，倒入蛋液，用刮刀不停从边缘往中间推。', '蛋开始结块但还湿润时离火，余温会继续熟。这时再加盐和胡椒。', '盛到刚烤好的吐司上，立刻吃。'],
  tips: ['盐太早放，蛋容易出水，最后再调。', '宁肯略嫩，不要等到锅里完全干。', '喜欢更滑，可以离火后迅速搅进一小块冷黄油。'],
};
