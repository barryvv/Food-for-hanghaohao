import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ziRanNiuRou: Recipe = {
  id: 'zi-ran-niu-rou',
  name: '孜然牛肉',
  category: '家常菜',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一小块安格斯牛肩，没有克数。孜然 2 汤勺，辣椒一把。英文把辣椒写成 7 到 8 个，菜谱跟中文的一把。盐适量。',
  ingredientGroups: [
    {
      name: '牛肉',
      items: [
        {
          name: '牛肩肉',
          amount: { quantity: 1, unit: '块' },
          note: '一小块，安格斯',
        },
        {
          name: '孜然',
          amount: { quantity: 2, unit: '汤勺' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '把' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '淀粉',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '汤勺' },
          note: '拌进肉里',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '汤勺' },
          note: '炒的时候',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '牛肉切片，用孜然、辣椒、1 茶勺酱油、半茶勺淀粉和 1 汤勺油抓匀。',
    '另用 1 汤勺油把牛肉滑熟。',
    '盐出锅前按口味加。',
  ],
  tips: [
    '油是两汤勺，一勺在肉里，一勺在锅里。',
    '牛肉没有重量，就按一小块。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=aQwvp0Dm0hk',
    title: '孜然牛肉',
  },
};
