import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiXiangJianJiXiong: Recipe = {
  id: 'xi-shi-xiang-jian-ji-xiong',
  name: '香煎鸡胸',
  category: '西餐',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  difficulty: '简单',
  summary: '鸡胸拍匀，盐胡椒后热锅煎，黄油香草收尾。切来配沙拉或意面，比水煮有滋味。',
  ingredientGroups: [
    {
      name: '鸡胸',
      items: [
        {
          name: '鸡胸肉',
          amount: {
            quantity: 300,
            unit: 'g',
          },
          note: '约 2 片，拍成均匀厚度',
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
            quantity: 15,
            unit: 'ml',
          },
        },
      ],
    },
    {
      name: '收尾',
      items: [
        {
          name: '黄油',
          amount: {
            quantity: 20,
            unit: 'g',
          },
        },
        {
          name: '大蒜',
          amount: {
            quantity: 2,
            unit: '瓣',
          },
          note: '拍扁',
        },
        {
          name: '百里香',
          amount: {
            quantity: 2,
            unit: '枝',
          },
          optional: true,
        },
        {
          name: '柠檬汁',
          amount: {
            quantity: 10,
            unit: 'ml',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['鸡胸两面抹盐胡椒。', '热锅倒橄榄油，下鸡胸，中火每面约 4–5 分钟，到表面金黄、中心熟透。', '转小火加黄油、蒜和百里香，浇汁 30–60 秒。', '出锅歇 3 分钟，切片，可淋柠檬汁。'],
  tips: ['拍均匀是关键，薄厚差太大容易一边老一边生。', '有温度计的话，中心约 74°C 就够。', '切片再浇一点锅汁，不会干。'],
};
