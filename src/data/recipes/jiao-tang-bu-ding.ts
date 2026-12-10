import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiaoTangBuDing: Recipe = {
  id: 'jiao-tang-bu-ding',
  name: '焦糖布丁',
  category: '甜品',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '四个约 9 厘米的模具。可以 150°C 烤 40 分钟，也可以蒸 10 分钟再焖 5 分钟。',
  ingredientGroups: [
    {
      name: '焦糖',
      items: [
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 55, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '糖色好了之后再加',
        },
      ],
    },
    {
      name: '布丁',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
          note: '大鸡蛋',
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '重奶油',
          amount: { quantity: 240, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '牛奶',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '热水',
          amount: { quantity: 1, unit: '适量' },
          note: '约 80°C，烤的时候做水浴',
        },
      ],
    },
  ],
  steps: [
    '30 克水加 55 克糖熬到琥珀色，离火再加 30 克水，分到 4 个模具底部。',
    '鸡蛋和 25 克糖打散，拌入奶油和牛奶，过筛，倒进模具。',
    '烤：预热 150°C，热水浴烤 40 分钟。蒸：等蛋液在室温放 20–30 分钟，开水上锅，中小火蒸 10 分钟，关火焖 5 分钟。',
    '冷藏后扣到盘子上。',
  ],
  tips: [
    '她说蒸之前让蛋液凉 20–30 分钟，比较不容易出气泡。',
    '模具更大就要加长烤或蒸的时间。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=G6HJXL_xK80',
    title: '焦糖布丁 Crème Caramel',
  },
};
