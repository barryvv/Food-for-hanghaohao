import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangSuLaJiao: Recipe = {
  id: 'xiang-su-la-jiao',
  name: '香酥辣椒',
  category: '家常菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '干辣椒 50 克配生芝麻 80 克。蛋清和水各 10 克。另炸 200 克花生。辣椒用 140°C 炸 7 到 8 分钟。',
  ingredientGroups: [
    {
      name: '辣椒',
      items: [
        {
          name: '干辣椒',
          amount: { quantity: 50, unit: 'g' },
          note: '1 杯多一点',
        },
        {
          name: '生芝麻',
          amount: { quantity: 80, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 35, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '蛋清',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '水',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '花生',
      items: [
        {
          name: '去皮花生',
          amount: { quantity: 200, unit: 'g' },
          note: '1 杯左右',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '辣椒油',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
  ],
  steps: [
    '花生凉油下锅，烧到冒泡后转小火，炸 7 到 8 分钟，拌 2 克盐和 2 克辣椒油。',
    '辣椒剪开，热水泡 30 分钟，再煮 5 分钟。',
    '芝麻、淀粉、4 克盐和糖拌匀，裹在辣椒上，再一点点拌入 10 克蛋清和 10 克水。',
    '140°C 炸 7 到 8 分钟。',
  ],
  tips: [
    '芝麻比辣椒多，吃的是酥芝麻。',
    '花生和辣椒的盐是两份。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=f7f9WQzYhVs',
    title: '香酥辣椒 Super Crispy Chilies',
  },
};
