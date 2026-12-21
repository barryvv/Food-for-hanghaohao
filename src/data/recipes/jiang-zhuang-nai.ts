import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangZhuangNai: Recipe = {
  id: 'jiang-zhuang-nai',
  name: '姜撞奶',
  category: '甜品',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两小碗。每碗先放 15 克姜汁，再冲 80°C 左右的热牛奶。奶粉 15 到 30 克，用来补蛋白质。',
  ingredientGroups: [
    {
      name: '姜汁',
      items: [
        {
          name: '生姜',
          amount: { quantity: 100, unit: 'g' },
          note: '用来榨汁',
        },
        {
          name: '姜汁',
          amount: { quantity: 15, unit: 'g' },
          note: '每碗 1 大勺，两碗就是 30 克',
        },
      ],
    },
    {
      name: '奶',
      items: [
        {
          name: '新鲜全脂牛奶',
          amount: { quantity: 330, unit: 'g' },
          note: '1 又 1/3 杯',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '奶粉',
          amount: { quantity: [15, 30], unit: 'g' },
          note: '1/8 到 1/4 杯',
        },
      ],
    },
  ],
  steps: [
    '100 克生姜磨出汁。每只碗里放 15 克姜汁。',
    '牛奶、糖和 15–30 克奶粉加热到大约 80°C。不要用常温货架上的超高温奶。',
    '热奶冲进姜汁里，不要再搅。静置到凝固。',
  ],
  tips: [
    '她说蛋白酶在 70°C 附近最能让牛奶凝住，所以奶要烧过 70°C，她一般烧到 80°C。',
    '姜汁要新鲜。冷藏过的姜汁容易不凝。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=QIqGeRnLGKk',
    title: '姜撞奶 Ginger Milk Curd',
  },
};
