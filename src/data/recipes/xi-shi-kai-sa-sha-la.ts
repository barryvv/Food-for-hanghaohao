import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiKaiSaShaLa: Recipe = {
  id: 'xi-shi-kai-sa-sha-la',
  name: '凯撒沙拉',
  category: '西餐',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 20,
  difficulty: '简单',
  summary: '脆生菜、烤面包丁、帕玛森，配蒜香蛋黄酱汁。当配菜或加鸡胸当主食都行。',
  ingredientGroups: [
    {
      name: '沙拉',
      items: [
        {
          name: '罗马生菜',
          amount: {
            quantity: 200,
            unit: 'g',
          },
          note: '撕块，沥干',
        },
        {
          name: '帕玛森芝士',
          amount: {
            quantity: 30,
            unit: 'g',
          },
          note: '刨片或擦丝',
        },
        {
          name: '吐司',
          amount: {
            quantity: 2,
            unit: '片',
          },
          note: '切丁',
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 15,
            unit: 'ml',
          },
          note: '烤面包丁',
        },
      ],
    },
    {
      name: '酱汁',
      items: [
        {
          name: '蛋黄',
          amount: {
            quantity: 1,
            unit: '个',
          },
        },
        {
          name: '大蒜',
          amount: {
            quantity: 1,
            unit: '瓣',
          },
          note: '剁成泥',
        },
        {
          name: '第戎芥末',
          amount: {
            quantity: 5,
            unit: 'g',
          },
        },
        {
          name: '柠檬汁',
          amount: {
            quantity: 15,
            unit: 'ml',
          },
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 40,
            unit: 'ml',
          },
        },
        {
          name: '鯷鱼蓉',
          amount: {
            quantity: 5,
            unit: 'g',
          },
          optional: true,
        },
        {
          name: '盐',
          amount: {
            quantity: 1,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 0.5,
            unit: 'g',
          },
        },
      ],
    },
  ],
  steps: ['吐司丁拌橄榄油，平底锅或烤箱烤到金黄酥脆。', '碗里把蛋黄、蒜泥、芥末、柠檬汁、鯷鱼拌匀，慢慢淋入橄榄油乳化成酱，调盐胡椒。', '生菜和大部分酱拌匀，装盘，撒面包丁和帕玛森。'],
  tips: ['生菜一定要干，酱才挂得住。', '不爱生蛋黄，可用巴氏杀菌蛋，或改成厚酸奶加芥末柠檬。', '加煎鸡胸就变成一餐的量。'],
};
