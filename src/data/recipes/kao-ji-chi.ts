import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaoJiChi: Recipe = {
  id: 'kao-ji-chi',
  name: '烤鸡翅',
  category: '家常菜',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '2.3 公斤鸡翅隔夜腌。220°C 先盖锡纸 20 分钟，揭开再烤，最后烤炙。',
  ingredientGroups: [
    {
      name: '腌料',
      items: [
        {
          name: '鸡翅',
          amount: { quantity: 2300, unit: 'g' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '大块',
        },
        {
          name: '大蒜',
          amount: { quantity: 10, unit: '瓣' },
        },
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生抽',
          amount: { quantity: 67, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '老抽',
          amount: { quantity: 16, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '美极鲜酱油',
          amount: { quantity: 16, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 2, unit: '个' },
          note: '小的',
        },
      ],
    },
  ],
  steps: [
    '鸡翅划两刀。葱姜蒜和花椒、生抽、老抽、美极鲜拌匀，腌过夜。',
    '连腌汁放进烤盘，摆上小土豆。盖锡纸，220°C 烤 20 分钟。',
    '揭开锡纸再烤 10–15 分钟。',
    '最后烤炙 3–5 分钟上色。',
  ],
  tips: [
    '生抽 67 克已经不少，老抽只负责上色。不要三勺酱油一样多。',
    '土豆是两个小的，和鸡翅一起烤，不是另做一道菜。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=oCsVPRiBWWs',
    title: '烤鸡翅 Oven Roast Chicken Wings',
  },
};
