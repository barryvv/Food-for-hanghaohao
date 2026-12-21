import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const huaShengTangYuan: Recipe = {
  id: 'hua-sheng-tang-yuan',
  name: '花生汤圆',
  category: '甜品',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 60 到 70 个。白色和紫色两块糯米团都做。每种都取出一小团煮熟，再揉回去，皮才拉得开。',
  ingredientGroups: [
    {
      name: '白色糯米团',
      items: [
        {
          name: '糯米粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 230, unit: 'g' },
          note: '粉的牌子不同，吸水量会差',
        },
      ],
    },
    {
      name: '紫色糯米团',
      items: [
        {
          name: '甜菜',
          amount: { quantity: 1, unit: '个' },
          note: '取汁 136 克',
        },
        {
          name: '糯米粉',
          amount: { quantity: 177, unit: 'g' },
          note: '甜菜汁的 1.3 倍',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '熟花生',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '碧根果',
          amount: { quantity: 50, unit: 'g' },
          alternative: {
            name: '其他坚果',
            amount: { quantity: 50, unit: 'g' },
          },
        },
        {
          name: '蜜枣',
          amount: { quantity: 50, unit: 'g' },
          alternative: {
            name: '其他果脯',
            amount: { quantity: 50, unit: 'g' },
          },
        },
        {
          name: '红糖',
          amount: { quantity: 60, unit: 'g' },
          alternative: {
            name: '黑糖',
            amount: { quantity: 60, unit: 'g' },
          },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 100, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '白色：300 克糯米粉用 230 克水和成团，取出 30 克煮 3 分钟，再揉回面团。',
    '紫色：1 个甜菜榨出 136 克汁，加 177 克糯米粉。取出 20 克煮 3 分钟，揉回去。',
    '花生、坚果、果脯捣碎，加 60 克红糖和 100 克黄油，拌成馅。',
    '包成小汤圆，水开后煮到浮起。',
  ],
  tips: [
    '煮熟揉回去的那 30 克和 20 克来自面团本身，不是额外的粉。',
    '水 230 克可以按粉的吸水略调，她这么写了。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=hdRAjpu7RkY',
    title: '花生汤圆 Sweet Rice Balls',
  },
};
