import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const danMaiTuSi: Recipe = {
  id: 'dan-mai-tu-si',
  name: '丹麦吐司',
  category: '烘焙',
  servings: 8,
  totalMinutes: 240,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '较难',
  summary: '面里 35 克黄油，另有 200 克用来起层。小模 190°C 烤 25 分钟，大模 35 分钟，中途盖锡纸。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 470, unit: 'g' },
          alternative: {
            name: '未漂白中筋面粉',
            amount: { quantity: 470, unit: 'g' },
          },
        },
        {
          name: '水',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 8, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '糖',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
        },
        {
          name: '黄油',
          amount: { quantity: 35, unit: 'g' },
          note: '和进面里',
        },
      ],
    },
    {
      name: '起层',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 200, unit: 'g' },
          note: '冷的，裹进去',
        },
      ],
    },
  ],
  steps: [
    '酵母、水、鸡蛋、糖、盐、面粉和 35 克黄油揉成团，发酵到松。',
    '200 克冷黄油包进面里，冷藏折叠几次。',
    '放进吐司模，发酵到膨大。',
    '预热 190°C。小模烤 25 分钟，大模 35 分钟。烤到 12 到 15 分钟盖锡纸。',
  ],
  tips: [
    '两份黄油不要倒在一起。',
    '酵母是 8 克，比她多数面包多。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Exw7vHVWLbo',
    title: '丹麦吐司 Croissant Loaf',
  },
};
