import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const ziZhiSuanNai: Recipe = {
  id: 'zi-zhi-suan-nai',
  name: '自制酸奶',
  category: '甜品',
  servings: 6,
  totalMinutes: 480,
  activeMinutes: 10,
  timeApproximate: true,
  difficulty: '简单',
  summary: '慢炖锅，一袋全脂奶。',
  ingredientGroups: [
    {
      name: '奶',
      items: [
        {
          name: '全脂牛奶',
          amount: { quantity: 1.3, unit: 'L' },
          note: '一袋，留出 1/3 杯',
        },
        {
          name: '原味希腊酸奶',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '留出 1/3 杯牛奶，和希腊酸奶调开。',
    '倒回剩下的奶里，用慢炖锅保温到凝固。',
  ],
  tips: [
    '标题里的猕猴桃和蜂蜜，简介没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=K3zM-veAXjY',
    title: 'Homemade Yogurt with Golden Kiwi and Honey',
  },
};
