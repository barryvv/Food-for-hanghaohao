import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianShuiHongDouZong: Recipe = {
  id: 'jian-shui-hong-dou-zong',
  name: '碱水红豆粽',
  category: '主食',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十八到二十个中等粽。糯米 1 公斤，豆沙 900 克到 1 公斤。枧水、黄油和红糖可以不放。',
  ingredientGroups: [
    {
      name: '粽子',
      items: [
        {
          name: '糯米',
          amount: { quantity: 1000, unit: 'g' },
          note: '每个大约 50–55 克',
        },
        {
          name: '豆沙',
          amount: { quantity: [900, 1000], unit: 'g' },
          note: '每个大约 45–50 克',
        },
        {
          name: '粽叶',
          amount: { quantity: [40, 50], unit: '片' },
        },
        {
          name: '糯米粉',
          amount: { quantity: 1, unit: '适量' },
          note: '一点点，用来防粘',
        },
        {
          name: '棉线',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '可以不放',
      items: [
        {
          name: '枧水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
          optional: true,
        },
        {
          name: '有盐黄油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
          optional: true,
        },
        {
          name: '红糖',
          amount: { quantity: 55, unit: 'g' },
          note: '1/3 杯',
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '糯米泡软。若用枧水、黄油和红糖，就拌进米里；这三样她标明可以不放。',
    '粽叶烫软。每个粽大约 50–55 克米、45–50 克豆沙。',
    '包好，用棉线扎紧，水开后煮熟。',
  ],
  tips: [
    '豆沙是一个区间，900 克到 1 公斤都可以。',
    '手粉只写了「一点糯米粉」，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=AgBz3yupiE0',
    title: '粽子包法 碱水红豆粽',
  },
};
