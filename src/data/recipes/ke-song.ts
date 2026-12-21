import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const keSong: Recipe = {
  id: 'ke-song',
  name: '可颂',
  category: '烘焙',
  servings: 4,
  totalMinutes: 240,
  activeMinutes: 60,
  timeApproximate: true,
  difficulty: '较难',
  summary: '八个。面团里只有 20 克黄油，另外 180 克用来裹层。先 218°C 烤 10 分钟，再 190°C 烤 12–14 分钟。',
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
          amount: { quantity: 155, unit: 'g' },
          note: '半杯加 2 大勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 330, unit: 'g' },
          note: '未漂白中筋或高筋，2 杯加 1/4 杯少一点',
        },
        {
          name: '糖',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 20, unit: 'g' },
          note: '室温，和进面里',
        },
      ],
    },
    {
      name: '裹入',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 180, unit: 'g' },
          note: '3/4 杯',
        },
      ],
    },
  ],
  steps: [
    '酵母用水化开，和面粉、糖、盐、20 克黄油揉成团，发酵到松。',
    '180 克黄油敲成片。面团擀开，包入黄油，冷藏后折三次，每次折完都要冷藏到黄油变硬。',
    '擀开，切成 8 个三角，卷成可颂，再醒到明显变大。',
    '预热 218°C 烤 10 分钟，降到 190°C 再烤 12–14 分钟。',
  ],
  tips: [
    '两份黄油不要倒在一起。20 克在面里，180 克是层。',
    '她说最容易失败的是水油融合。黄油变软就要送回冰箱。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=WGHmecm7_iU',
    title: '牛角包 可颂 Croissant 普通黄油 手工操作 经典蜂窝结构',
  },
};
