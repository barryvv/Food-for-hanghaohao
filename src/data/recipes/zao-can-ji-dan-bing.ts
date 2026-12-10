import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zaoCanJiDanBing: Recipe = {
  id: 'zao-can-ji-dan-bing',
  name: '早餐鸡蛋饼',
  category: '主食',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '六七张小饼。面粉只有 35 克，鸡蛋两个，水 125 克，小火慢摊。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 35, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
          note: '大鸡蛋',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '葱花',
          amount: { quantity: 10, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '每次摊之前薄薄刷一层',
        },
      ],
    },
  ],
  steps: [
    '面粉和水搅开，打入鸡蛋、盐和葱花。',
    '平底锅小火，每次刷一层薄油，倒入薄薄一层糊。',
    '表面定型后翻面，两面刚上色就盛出。大约能摊 6–7 张。',
  ],
  tips: [
    '面粉只有 35 克，糊是稀的。加多了就变成厚饼。',
    '她说每次摊之前都要刷油。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=RzAhcPJSm3k',
    title: '早餐鸡蛋饼 Savory Crepe',
  },
};
