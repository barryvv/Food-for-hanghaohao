import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiNingMengHuangYouXia: Recipe = {
  id: 'xi-shi-ning-meng-huang-you-xia',
  name: '柠檬黄油虾',
  category: '西餐',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 15,
  difficulty: '简单',
  summary: '虾快速煎香，锅里用黄油、蒜和柠檬收汁。配意面或面包蘸汁，十分钟就能上桌。',
  ingredientGroups: [
    {
      name: '虾',
      items: [
        {
          name: '大虾',
          amount: {
            quantity: 300,
            unit: 'g',
          },
          note: '去壳留尾，擦干',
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
            quantity: 1,
            unit: 'g',
          },
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 15,
            unit: 'ml',
          },
        },
      ],
    },
    {
      name: '汁',
      items: [
        {
          name: '黄油',
          amount: {
            quantity: 30,
            unit: 'g',
          },
        },
        {
          name: '大蒜',
          amount: {
            quantity: 3,
            unit: '瓣',
          },
          note: '剁末',
        },
        {
          name: '柠檬汁',
          amount: {
            quantity: 20,
            unit: 'ml',
          },
        },
        {
          name: '欧芹',
          amount: {
            quantity: 8,
            unit: 'g',
          },
          note: '切碎',
        },
        {
          name: '辣椒片',
          amount: {
            quantity: 1,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['虾抹盐胡椒。锅热倒橄榄油，虾单层下锅，每面约 1 分钟，变色就盛出。', '同锅转小火，下黄油和蒜末（可加辣椒片）炒香。', '倒柠檬汁，把虾倒回锅里快速翻匀，撒欧芹，立刻关火。'],
  tips: ['虾千万别久煮，会老。', '擦干再煎，才有焦香。', '汁剩得多，留着拌意面正好。'],
};
