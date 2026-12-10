import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanXiangMianBao: Recipe = {
  id: 'suan-xiang-mian-bao',
  name: '蒜香面包',
  category: '烘焙',
  servings: 6,
  totalMinutes: 220,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '高筋粉配杜兰面粉。蒜和葱白用黄油小火炒 5 分钟，卷进面里，205°C 烤 25–28 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '酵母',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '室温水',
          amount: { quantity: 200, unit: 'g' },
          note: '半杯加 1/3 杯',
        },
        {
          name: '高筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '1 又 1/3 杯',
        },
        {
          name: '杜兰面粉',
          amount: { quantity: 100, unit: 'g' },
          note: '2/3 杯',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '油',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '蒜馅',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '头' },
        },
        {
          name: '葱白',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
  ],
  steps: [
    '酵母用水化开，加入两种面粉、糖、盐和油，揉成团，醒 20 分钟。',
    '再揉约 1 分钟，发酵 1.5–2 小时。',
    '蒜和葱白切碎，加 50 克黄油和 4 克盐，小火炒 5 分钟，放凉。',
    '面团擀开，涂上蒜馅，卷或切成她视频里的星形，再发酵 45–60 分钟。',
    '烤箱预热到 205°C，烤 25–28 分钟。',
  ],
  tips: [
    '杜兰面粉没有的话，整份口感会不一样。她是两种面粉分开称的。',
    '蒜馅要炒 5 分钟再放凉。热馅会烫死酵母。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=2DAX6ypPFI0',
    title: '蒜香面包 Garlic Bread / Star Bread',
  },
};
