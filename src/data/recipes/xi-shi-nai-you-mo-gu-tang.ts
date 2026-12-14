import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiNaiYouMoGuTang: Recipe = {
  id: 'xi-shi-nai-you-mo-gu-tang',
  name: '奶油蘑菇汤',
  category: '西餐',
  servings: 4,
  totalMinutes: 35,
  activeMinutes: 25,
  difficulty: '简单',
  summary: '蘑菇炒香，和洋葱一起煮软，打成泥再加奶油。配面包当开胃汤，或配沙拉当轻食。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '蘑菇',
          amount: {
            quantity: 400,
            unit: 'g',
          },
          note: '切片',
        },
        {
          name: '洋葱',
          amount: {
            quantity: 1,
            unit: '个',
          },
          approx: {
            quantity: 120,
            unit: 'g',
          },
          note: '切丁',
        },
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
            quantity: 2,
            unit: '瓣',
          },
        },
        {
          name: '鸡汤或蔬菜汤',
          amount: {
            quantity: 700,
            unit: 'ml',
          },
        },
        {
          name: '淡奶油',
          amount: {
            quantity: 120,
            unit: 'ml',
          },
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
            quantity: 1,
            unit: '枝',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['黄油化开，先煎一部分蘑菇到焦香盛出留顶料；再下洋葱和剩余蘑菇炒软，加蒜。', '倒入汤和百里香，煮 12–15 分钟。', '取出香草，用搅拌棒打成细泥。加奶油，调盐胡椒，小火温热。', '盛碗，放上预留的焦香蘑菇片。'],
  tips: ['留一点整片蘑菇做顶，口感更有层次。', '太稠就加汤，太稀就再煮两分钟。', '素食用蔬菜汤即可。'],
};
