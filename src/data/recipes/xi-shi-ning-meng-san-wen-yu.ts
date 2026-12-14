import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiNingMengSanWenYu: Recipe = {
  id: 'xi-shi-ning-meng-san-wen-yu',
  name: '柠檬黄油三文鱼',
  category: '西餐',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  difficulty: '简单',
  summary: '皮朝下先煎脆，翻面后浇柠檬黄油。配绿叶菜或土豆泥，是干净利落的一餐。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '三文鱼排',
          amount: {
            quantity: 300,
            unit: 'g',
          },
          note: '带皮，约 2 块',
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
          name: '橄榄油',
          amount: {
            quantity: 10,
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
            quantity: 25,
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
          name: '大蒜',
          amount: {
            quantity: 1,
            unit: '瓣',
          },
          note: '剁末',
          optional: true,
        },
        {
          name: '欧芹',
          amount: {
            quantity: 5,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['鱼擦干，皮和肉面抹盐胡椒。', '不粘锅中火加热橄榄油，皮朝下入锅，压住 20 秒，煎 3–4 分钟到皮酥。', '翻面再煎 1–2 分钟，视厚度而定，中心还粉嫩即可。', '转小火，加黄油、蒜和柠檬汁，浇在鱼上，撒欧芹出锅。'],
  tips: ['皮一定要干，才煎得脆。', '不要煎到全熟发柴，离火后还会熟一点。', '柠檬汁后放，不然黄油容易糊。'],
};
