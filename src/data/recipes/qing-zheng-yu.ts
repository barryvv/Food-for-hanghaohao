import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qingZhengYu: Recipe = {
  id: 'qing-zheng-yu',
  name: '清蒸鱼',
  category: '家常菜',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '活罗非鱼，不要用冷冻的。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '罗非鱼',
          amount: { quantity: [500, 600], unit: 'g' },
          note: '要活的',
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 3, unit: '大勺' },
          note: '带豆的辣椒酱',
        },
        {
          name: '姜',
          amount: { quantity: 6, unit: '片' },
        },
        {
          name: '香菜',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '蒜',
          amount: { quantity: 0.25, unit: '杯' },
          note: '末',
        },
        {
          name: '油',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '蒸鱼酱油',
          amount: { quantity: 3, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '鱼洗净划刀，两面抹辣椒酱，刀口里塞姜。',
    '蒸熟后倒掉盘里多余的汤。',
    '铺香菜、葱和蒜末，浇热油，再淋蒸鱼酱油。',
  ],
  tips: [
    '用量在英文列表里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rYlL0oOMFq0',
    title: 'How to Make Chinese Style Steamed Whole Fish',
  },
};
