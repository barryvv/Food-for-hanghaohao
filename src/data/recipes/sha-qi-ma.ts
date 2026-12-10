import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shaQiMa: Recipe = {
  id: 'sha-qi-ma',
  name: '沙琪玛',
  category: '甜品',
  servings: 8,
  totalMinutes: 80,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十六块。面条炸好后拌进熬到 110–112°C 的糖浆。小苏打不到 1 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '1 又 1/3 杯',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
          note: '约 110 克',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '适量' },
          note: '防粘',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '炸面条',
        },
      ],
    },
    {
      name: '糖浆',
      items: [
        {
          name: '水',
          amount: { quantity: 100, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '白糖',
          amount: { quantity: 150, unit: 'g' },
          note: '3/4 杯',
        },
        {
          name: '麦芽糖',
          amount: { quantity: 50, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
  ],
  steps: [
    '面粉、小苏打、15 克水和鸡蛋揉成团，擀薄，切成细条。',
    '条上扑一点玉米淀粉，下热油炸到酥。',
    '100 克水、150 克糖和 50 克麦芽糖熬到 110–112°C。',
    '糖浆离火，拌入炸好的条，压平，放凉切成 16 块。',
  ],
  tips: [
    '糖浆温度是 230–234°F。没到这个温度，冷却后会塌。',
    '果仁、芝麻、椰丝她说可以在拌糖浆时加，但这条原味配方里没有它们的用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=VkgWeCxZfi4',
    title: '沙琪玛 Saqima',
  },
};
