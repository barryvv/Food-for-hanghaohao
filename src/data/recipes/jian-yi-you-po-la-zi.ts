import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianYiYouPoLaZi: Recipe = {
  id: 'jian-yi-you-po-la-zi',
  name: '简易油泼辣子',
  category: '家常菜',
  servings: 8,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '细辣面和带籽粗辣面各四分之一杯。',
  ingredientGroups: [
    {
      name: '辣子',
      items: [
        {
          name: '细辣面',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '带籽粗辣面',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '姜粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生芝麻',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '两种辣面、五香粉和姜粉拌匀。',
    '热油泼上，再拌芝麻。',
    '醋最后点，颜色会变。',
  ],
  tips: [
    '她说点醋前后颜色不一样，醋要后放。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=liyy9eb2xb0',
    title: '【西安油泼辣子】 简易法',
  },
};
