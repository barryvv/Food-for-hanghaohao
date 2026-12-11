import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ziMiZong: Recipe = {
  id: 'zi-mi-zong',
  name: '紫米粽',
  category: '主食',
  servings: 8,
  totalMinutes: 240,
  activeMinutes: 60,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 34 个小粽。紫糯米 150 克，白糯米 750 克，蜜枣 300 克。小火煮 3 小时。',
  ingredientGroups: [
    {
      name: '粽',
      items: [
        {
          name: '紫糯米',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '糯米',
          amount: { quantity: 750, unit: 'g' },
        },
        {
          name: '绿豆',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '花生',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '桂圆肉',
          amount: { quantity: 100, unit: 'g' },
        },
        {
          name: '蜜枣',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '粽叶',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '棉线',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '米和绿豆泡软。花生、桂圆、蜜枣准备好。',
    '包成约 34 个双色小粽。',
    '小火微开煮 3 小时。',
  ],
  tips: [
    '紫米只占 150 克，白糯米是 750 克。',
    '叶子和线没有片数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Cb5NAXDZ5gc',
    title: '蜜枣紫米粽',
  },
};
