import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ruanBing: Recipe = {
  id: 'ruan-bing',
  name: '软饼',
  category: '主食',
  servings: 6,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '面粉按 250 毫升的标准杯量了 4 杯，也就是 620 克。水 375 克。烙软饼。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 620, unit: 'g' },
          note: '4 杯，250 毫升量杯',
        },
        {
          name: '泡打粉',
          amount: { quantity: 5, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '油',
          amount: { quantity: 55, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 375, unit: 'g' },
          note: '1.5 杯',
        },
      ],
    },
  ],
  steps: [
    '泡打粉、盐和油和进水里，再和面粉揉匀，醒一会儿。',
    '分成小剂，擀薄。',
    '干锅或少油，两面烙软。',
  ],
  tips: [
    '她写明杯子是 250 毫升标准杯，所以克数和杯是对得上的。',
    '这是软饼，不是葱油饼。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=S_b8FgKy7Ug',
    title: '烙的是什么饼 手法太神奇了',
  },
};
