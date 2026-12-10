import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanNai: Recipe = {
  id: 'suan-nai',
  name: '酸奶',
  category: '甜品',
  servings: 6,
  totalMinutes: 900,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '1.3 升全脂牛奶，1 大勺糖，2 大勺原味酸奶当引子。30°C 放 12 到 15 小时。',
  ingredientGroups: [
    {
      name: '酸奶',
      items: [
        {
          name: '全脂牛奶',
          amount: { quantity: 1300, unit: 'ml' },
          note: '1.3 升',
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '原味酸奶',
          amount: { quantity: 2, unit: '大勺' },
          note: '当引子',
        },
      ],
    },
  ],
  steps: [
    '牛奶加 1 大勺糖，加热到温热后放凉到大约 30°C。',
    '拌入 2 大勺原味酸奶。',
    '盖上，在 30°C 放 12 到 15 小时，到凝固、变厚。',
  ],
  tips: [
    '温度她写的是 86°F，也就是 30°C。过高会把引子烫死。',
    '时间是 12 到 15 小时，不是当天就能喝的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=CazNUR3bK3s',
    title: '酸奶 Thick Yogurt',
  },
};
