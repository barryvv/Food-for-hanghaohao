import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kongXinCongYouBing: Recipe = {
  id: 'kong-xin-cong-you-bing',
  name: '空心葱油饼',
  category: '面食',
  servings: 4,
  totalMinutes: 60,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 8 个，炸的时候会鼓起来。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '小香葱',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 170, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '面粉',
          amount: { quantity: 300, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '葱、盐、酵母、水和油和进面粉。',
    '剂子擀开，下油锅炸到鼓成圆包。',
  ],
  tips: [
    '她说可以做 8 个。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=duNCfVeaa3g',
    title: '空心葱油饼',
  },
};
