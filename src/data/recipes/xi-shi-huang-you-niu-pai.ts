import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiHuangYouNiuPai: Recipe = {
  id: 'xi-shi-huang-you-niu-pai',
  name: '黄油煎牛排',
  category: '西餐',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '家常西餐里最常做的一块肉。盐胡椒先抹匀，热锅封色，最后用黄油、蒜和迷迭香浇汁，歇几分钟再切。',
  ingredientGroups: [
    {
      name: '牛排',
      items: [
        {
          name: '肋眼或西冷牛排',
          amount: {
            quantity: 400,
            unit: 'g',
          },
          note: '约 2 块，厚 2–2.5 厘米',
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
          note: '现磨更好',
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
      name: '浇汁',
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
          note: '拍扁',
        },
        {
          name: '迷迭香或百里香',
          amount: {
            quantity: 2,
            unit: '枝',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['牛排擦干，两面抹盐和黑胡椒，室温静置 15 分钟。', '厚底锅大火烧热，倒橄榄油，下牛排。不要反复翻，每面约 2–3 分钟，封出焦香的壳。', '转中火，加黄油、蒜和香草。倾斜锅，用勺子把融化的黄油反复浇到肉面上，再各面补 30–60 秒。', '出锅放砧板上歇 3–5 分钟，再顺着纹理切片上桌。'],
  tips: ['肉太冷下锅容易外焦里生，记得先回温。', '想更熟就延长黄油浇汁的时间，不要一直大火硬煎。', '切之前一定要歇，汁才会留在肉里。'],
};
