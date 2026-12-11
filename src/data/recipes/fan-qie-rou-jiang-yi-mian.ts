import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fanQieRouJiangYiMian: Recipe = {
  id: 'fan-qie-rou-jiang-yi-mian',
  name: '番茄肉酱意面',
  category: '主食',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '干意面 170 克是两人份。酱的用量她按每一份写，这里已经乘成两份。牛肉用中文简介的每份 60 克。',
  ingredientGroups: [
    {
      name: '面条',
      items: [
        {
          name: '干意面',
          amount: { quantity: 170, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺，煮面水。煮 10–11 分钟',
        },
      ],
    },
    {
      name: '肉酱',
      items: [
        {
          name: '橄榄油',
          amount: { quantity: 24, unit: 'g' },
          note: '每份 12 克',
        },
        {
          name: '大蒜',
          amount: { quantity: 30, unit: 'g' },
          note: '每份 15 克，约 2 瓣',
        },
        {
          name: '洋葱',
          amount: { quantity: 80, unit: 'g' },
          note: '每份 40 克',
        },
        {
          name: '牛肉碎',
          amount: { quantity: 120, unit: 'g' },
          note: '每份 60 克。英文简介写成 50 克，这里跟中文',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '每份 4 克',
        },
        {
          name: '意大利西红柿酱',
          amount: { quantity: 160, unit: 'g' },
          note: '每份 80 克',
        },
        {
          name: '欧芹',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '帕玛森奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '煮面水加 8 克盐，意面煮 10–11 分钟。',
    '橄榄油炒香蒜和洋葱，下牛肉碎和 8 克盐，炒散。',
    '加入西红柿酱，收到能挂在面上。',
    '拌入面条，撒欧芹和帕玛森。这两样她没有写克数。',
  ],
  tips: [
    '酱料在简介里是「每一份」。170 克面是两个人，所以酱按两倍写进菜谱。',
    '中文写牛肉每份 60 克，英文写 50 克。采用中文的 60 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=JBN-k3-noVo',
    title: '番茄肉酱意面  Spaghetti with Meat Sauce',
  },
};
