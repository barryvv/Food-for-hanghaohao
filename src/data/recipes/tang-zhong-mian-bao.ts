import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tangZhongMianBao: Recipe = {
  id: 'tang-zhong-mian-bao',
  name: '汤种面包',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '两个 450 克吐司模。汤种用 36 克面粉和 180 克水，面团里只用其中 150 克。',
  ingredientGroups: [
    {
      name: '汤种',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 36, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 180, unit: 'g' },
        },
      ],
    },
    {
      name: '面团',
      items: [
        {
          name: '汤种',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '高筋面粉',
          amount: { quantity: 460, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '糖',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蛋清',
          amount: { quantity: 65, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 50, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '36 克面粉和 180 克水煮成糊，放凉。面团只用 150 克。',
    '其余材料和汤种揉到出筋，再揉进黄油。',
    '分成两个吐司，发酵到八九分满。',
    '有风扇就 175°C 烤 30 分钟。没有风扇用 190°C，也是 30 分钟。',
  ],
  tips: [
    '汤种会剩大约 66 克，不要全倒进去。',
    '酵母是 1 大勺，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rxIS1rJ6M08',
    title: '汤种面包',
  },
};
