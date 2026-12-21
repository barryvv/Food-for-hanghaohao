import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congYouFoKaXia: Recipe = {
  id: 'cong-you-fo-ka-xia',
  name: '葱油佛卡夏',
  category: '烘焙',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '高筋面团，表面铺葱和欧芹。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 350, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 280, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '浇头',
      items: [
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '欧芹',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉、水、酵母、糖、盐和油揉成团，发到充满气泡。',
    '面上按坑，铺葱、欧芹和油，烤熟。',
  ],
  tips: [
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uJkUPPu_YPc',
    title: '葱油佛卡夏',
  },
};
