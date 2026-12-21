import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hanBaoMianBao: Recipe = {
  id: 'han-bao-mian-bao',
  name: '汉堡面包',
  category: '烘焙',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十二个。四个鸡蛋、120 克黄油、400 克高筋粉。205°C 烤 13 到 15 分钟。蛋液适量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '牛奶',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
        },
        {
          name: '高筋面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 120, unit: 'g' },
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '蛋液',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进牛奶，加鸡蛋、糖、盐和面粉揉匀，再揉进黄油。',
    '发酵后分成 12 个，做成圆面包，再醒。',
    '刷蛋液。预热 205°C 烤 13 到 15 分钟。',
  ],
  tips: [
    '黄油是面粉的 30%，她把这叫脂肪偏少的布里欧修，好夹肉饼。',
    '肉饼用量在汉堡肉饼那条，不在这里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=AxUfEKI1ww8',
    title: '汉堡面包 Brioche Burger Buns',
  },
};
