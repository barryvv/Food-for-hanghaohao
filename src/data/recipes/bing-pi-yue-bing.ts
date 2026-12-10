import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const bingPiYueBing: Recipe = {
  id: 'bing-pi-yue-bing',
  name: '冰皮月饼',
  category: '甜品',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十六个小月饼，大约 45 克一个。奶黄馅要蒸或炒熟，冰皮用糯米粉、粘米粉和澄粉。',
  ingredientGroups: [
    {
      name: '奶黄馅',
      items: [
        {
          name: '奶粉',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '澄粉',
          amount: { quantity: 35, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 50, unit: 'g' },
          note: '融化',
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
        },
      ],
    },
    {
      name: '冰皮',
      items: [
        {
          name: '糯米粉',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '粘米粉',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '澄粉',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 185, unit: 'g' },
        },
        {
          name: '炼乳',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
        },
      ],
    },
    {
      name: '手粉',
      items: [
        {
          name: '糯米粉',
          amount: { quantity: 15, unit: 'g' },
          note: '防粘，不蒸进去',
        },
      ],
    },
  ],
  steps: [
    '奶粉、澄粉和牛奶先搅开，再加鸡蛋、融化黄油和糖。小火炒或蒸到成团，放凉，分成约 25 克一份。',
    '冰皮材料混合，蒸到熟、搅匀，放凉后分成约 20 克一份。',
    '手粉用那 15 克糯米粉。皮包馅，放进约 50 克的模具压好。',
    '冷藏保存。室温容易坏，冷藏太久淀粉也会变硬。',
  ],
  tips: [
    '她说 45 克也行，只是比 50 克模具矮一点。',
    '冰皮没有烘烤，不要在室温放一整天。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=L7a1d4dj1rs',
    title: '冰皮月饼 Mooncake',
  },
};
