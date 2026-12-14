import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiHuangYouTuDouNi: Recipe = {
  id: 'xi-shi-huang-you-tu-dou-ni',
  name: '黄油土豆泥',
  category: '西餐',
  servings: 4,
  totalMinutes: 35,
  activeMinutes: 25,
  difficulty: '简单',
  summary: '粉质土豆煮软，趁热过网，黄油和温牛奶分次搅进去。配牛排、烤鸡或煎鱼都好。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '粉质土豆',
          amount: {
            quantity: 800,
            unit: 'g',
          },
          note: '去皮切块',
        },
        {
          name: '黄油',
          amount: {
            quantity: 60,
            unit: 'g',
          },
        },
        {
          name: '全脂牛奶',
          amount: {
            quantity: 120,
            unit: 'ml',
          },
          note: '温热',
        },
        {
          name: '盐',
          amount: {
            quantity: 6,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 1,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['土豆块冷水下锅，水开后煮 15–20 分钟到筷子轻松戳穿。', '沥干，回锅小火烘干 1 分钟。趁热压泥或过网筛。', '分次拌入黄油，再慢慢倒温牛奶，搅到顺滑。', '调盐和胡椒，趁热上。'],
  tips: ['水开再计时，土豆才均匀软。', '搅拌机容易出筋，用手压或过网更好。', '牛奶要热的，冷牛奶会让泥发腻发坨。'],
};
