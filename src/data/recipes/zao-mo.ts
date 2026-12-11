import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zaoMo: Recipe = {
  id: 'zao-mo',
  name: '枣馍',
  category: '面食',
  servings: 5,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十个中等枣馍。面里有一小块冰，红枣她只写了适量，用来造型。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 600, unit: 'g' },
          note: '蓬松量 4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 茶勺',
        },
        {
          name: '糖',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '冰块',
          amount: { quantity: 45, unit: 'g' },
          note: '2 块',
        },
        {
          name: '酵母',
          amount: { quantity: 5, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '水',
          amount: { quantity: 350, unit: 'g' },
          note: '1 又 1/3 杯加 1 汤勺',
        },
        {
          name: '红枣',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母、盐、糖化进水里，加入冰块和面粉揉匀。冰会慢慢化开，面团偏凉。',
    '发酵到变大，分成 10 份。',
    '揉圆或做成想要的形状，把枣按在表面。再醒一会儿。',
    '水开后蒸熟，焖几分钟再开盖。',
  ],
  tips: [
    '45 克冰是和进面里的，不是冰镇。目的是让面团在发酵前保持凉。',
    '枣没有个数，按造型用。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=vnkbmY3aIts',
    title: '枣馍  几种简单的造型 最适合家庭制作',
  },
};
