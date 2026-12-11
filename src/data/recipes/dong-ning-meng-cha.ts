import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const dongNingMengCha: Recipe = {
  id: 'dong-ning-meng-cha',
  name: '冻柠檬茶',
  category: '甜品',
  servings: 4,
  totalMinutes: 1500,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四个柠檬。中文写白糖适量，英文给了半杯到一杯，菜谱用这个区间。红茶包一个。',
  ingredientGroups: [
    {
      name: '茶',
      items: [
        {
          name: '柠檬',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '白糖',
          amount: { quantity: [0.5, 1], unit: '杯' },
          note: '中文写适量，英文是半杯到一杯',
        },
        {
          name: '红茶包',
          amount: { quantity: 1, unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '柠檬洗净切片。',
    '一层柠檬一层糖，腌 1 到 2 天，再放冰箱。',
    '泡一杯红茶，加腌好的汁和柠檬片。热喝就不加冰。',
  ],
  tips: [
    '糖的区间来自她的英文简介。',
    '一次腌好，可以分几次冲。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=f3kDr_gW_io',
    title: '冻柠檬茶',
  },
};
