import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const diYuJiChi: Recipe = {
  id: 'di-yu-ji-chi',
  name: '地狱鸡翅',
  category: '家常菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十四个小鸡翅，约 500 克。魔鬼辣椒 1 到 4 个，看能吃多辣。先 150–160°C 炸 3 分钟，再 180°C 炸 1 分钟。',
  ingredientGroups: [
    {
      name: '腌料',
      items: [
        {
          name: '魔鬼辣椒',
          amount: { quantity: [1, 4], unit: '个' },
          note: '干的先泡软，也可换普通辣椒',
        },
        {
          name: '大蒜',
          amount: { quantity: 5, unit: '瓣' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺，红糖或白糖',
        },
        {
          name: '生抽',
          amount: { quantity: 22, unit: 'g' },
          note: '1.5 大勺',
        },
        {
          name: '酸奶',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺，白脱牛奶也可以',
        },
      ],
    },
    {
      name: '鸡翅',
      items: [
        {
          name: '小鸡翅',
          amount: { quantity: 500, unit: 'g' },
          note: '14 个',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 50, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 50, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '出锅撒',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
          note: '出锅撒',
        },
      ],
    },
  ],
  steps: [
    '辣椒、蒜和腌料打成酱，鸡翅抓匀，冷藏过夜。',
    '面粉和淀粉混合，鸡翅裹上。',
    '油温 150–160°C 炸 3 分钟，再升到 180°C 炸 1 分钟。',
    '出锅撒盐和辣椒粉，这两样没有克数。',
  ],
  tips: [
    '辣椒从 1 个或 2 个开始。4 个她说已经比较辣。',
    '出锅的盐不要和腌料里的 2 克算成一份。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Y0vcsMn_7LI',
    title: '地狱炸鸡翅 Ghost Pepper Wings',
  },
};
