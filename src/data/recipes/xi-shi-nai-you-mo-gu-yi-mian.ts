import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiNaiYouMoGuYiMian: Recipe = {
  id: 'xi-shi-nai-you-mo-gu-yi-mian',
  name: '奶油蘑菇意面',
  category: '西餐',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  difficulty: '简单',
  summary: '蘑菇先煎出香气，再加蒜和奶油收汁，拌意面。比番茄酱更撑肚子，适合晚饭。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '意面',
          amount: {
            quantity: 200,
            unit: 'g',
          },
        },
        {
          name: '盐',
          amount: {
            quantity: 10,
            unit: 'g',
          },
          note: '煮面水',
        },
      ],
    },
    {
      name: '酱',
      items: [
        {
          name: '蘑菇',
          amount: {
            quantity: 250,
            unit: 'g',
          },
          note: '切片，褐菇或白蘑菇',
        },
        {
          name: '黄油',
          amount: {
            quantity: 20,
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
          name: '大蒜',
          amount: {
            quantity: 2,
            unit: '瓣',
          },
          note: '剁末',
        },
        {
          name: '淡奶油',
          amount: {
            quantity: 150,
            unit: 'ml',
          },
        },
        {
          name: '盐',
          amount: {
            quantity: 3,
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
          name: '欧芹',
          amount: {
            quantity: 5,
            unit: 'g',
          },
          optional: true,
          note: '切碎',
        },
        {
          name: '帕玛森芝士',
          amount: {
            quantity: 20,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['水开加盐下面，煮到稍硬，留面汤。', '锅里黄油和橄榄油烧热，蘑菇平铺煎到两面焦香、水分收干，再下蒜末炒香。', '倒入淡奶油，小火煮 2–3 分钟，调盐和黑胡椒。', '意面入锅，加少许面汤翻匀。撒欧芹和芝士上桌。'],
  tips: ['蘑菇别一上来就翻炒，先静静煎出颜色。', '奶油酱不要大火狂煮，容易分离。', '可以加一点培根丁，更香。'],
};
