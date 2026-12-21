import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qiaoKeLiBingQiLin: Recipe = {
  id: 'qiao-ke-li-bing-qi-lin',
  name: '巧克力冰淇淋',
  category: '甜品',
  servings: 6,
  totalMinutes: 600,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '鲜奶油 350 克、牛奶 250 克、蛋黄 3 个、糖 60 克、半甜巧克力 200 克、咖啡粉 5 克。加热到 70°C，冷藏过夜。',
  ingredientGroups: [
    {
      name: '冰淇淋',
      items: [
        {
          name: '鲜奶油',
          amount: { quantity: 350, unit: 'g' },
          note: '1.5 杯',
        },
        {
          name: '蛋黄',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '全脂牛奶',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯加 1 小勺',
        },
        {
          name: '半甜巧克力',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '速溶咖啡粉',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '巧克力弄碎。蛋黄、牛奶、糖、奶油、巧克力和咖啡粉放在一起。',
    '加热到 70°C，搅拌到巧克力和糖化开。',
    '放凉，冷藏过夜。',
    '用冰淇淋机搅过再冷冻。没有机器就按她香草冰淇淋那条，冷冻中间再打一次。这条写的是冰淇淋机。',
  ],
  tips: [
    '温度是 160°F，也就是 70°C。不要煮到蛋黄结块。',
    '这和香草冰淇淋不是同一份配方。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YNzGZMLWY_Q',
    title: '巧克力冰淇淋 Chocolate Ice Cream',
  },
};
