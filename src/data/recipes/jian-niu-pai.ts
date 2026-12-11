import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianNiuPai: Recipe = {
  id: 'jian-niu-pai',
  name: '煎牛排',
  category: '家常菜',
  servings: 1,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一块约 2.5 厘米厚的纽约客。盐和黑胡椒先入味，黄油、蒜和百里香在最后浇上去。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '纽约客牛排',
          amount: { quantity: 430, unit: 'g' },
          note: '1 块，约 2.5 厘米厚',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '犹太盐更好，没有就用食盐',
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '现磨',
        },
      ],
    },
    {
      name: '淋汁',
      items: [
        {
          name: '黄油',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '大蒜',
          amount: { quantity: 15, unit: 'g' },
          note: '拍松',
        },
        {
          name: '百里香',
          amount: { quantity: 4, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '牛排两面抹上盐和黑胡椒，室温放一会儿，表面的水汽收一收。',
    '厚底锅烧热，牛排下锅，两面煎到自己要的熟度。',
    '转小火，加黄油、蒜和百里香，用融化的黄油反复淋肉面。',
    '出锅歇两三分钟再切。',
  ],
  tips: [
    '这块肉按她英文简介是 430 克、1 英寸厚。更薄的排要缩短时间。',
    '盐就 2 克、胡椒 1 克，味道靠最后的黄油蒜香，不是靠厚厚一层盐。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=PUCLToWjMKs',
    title: '煎牛排的那些事 小高姐6分钟内全部讲清楚',
  },
};
