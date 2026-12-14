import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiFanQieYiMian: Recipe = {
  id: 'xi-shi-fan-qie-yi-mian',
  name: '番茄罗勒意面',
  category: '西餐',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  difficulty: '简单',
  summary: '蒜和橄榄油起锅，番茄慢慢收浓，甩进煮好的意面和罗勒。酱少而香，不盖过面本身的嚼劲。',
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
          note: '意粉或细扁面都行',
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
          name: '橄榄油',
          amount: {
            quantity: 30,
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
          name: '番茄罐头或熟番茄',
          amount: {
            quantity: 400,
            unit: 'g',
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
          name: '新鲜罗勒',
          amount: {
            quantity: 10,
            unit: 'g',
          },
        },
        {
          name: '帕玛森芝士',
          amount: {
            quantity: 20,
            unit: 'g',
          },
          optional: true,
          note: '擦丝',
        },
      ],
    },
  ],
  steps: ['大锅水烧开，加盐，下面煮到比包装写的时间少 1 分钟，留半碗面汤。', '另起锅，橄榄油小火煸香蒜片，倒入番茄，中火煮 8–10 分钟，收成浓酱，调盐和黑胡椒。', '意面捞进酱锅，淋一两勺面汤，大火翻匀，让酱挂在面上。', '关火，撕进罗勒，撒芝士，立刻上桌。'],
  tips: ['面汤的淀粉能让酱和面粘在一起，别把水倒光。', '罗勒最后放，颜色和香味才在。', '想吃肉，可以先煎一点香肠末再下番茄。'],
};
