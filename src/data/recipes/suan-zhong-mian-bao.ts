import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanZhongMianBao: Recipe = {
  id: 'suan-zhong-mian-bao',
  name: '酸种面包',
  category: '烘焙',
  servings: 8,
  totalMinutes: 600,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '两个面包。鲁邦种 45 克加 90 克面粉、90 克水，养 7 到 8 小时。主面团面粉 650 克、水 500 克、种 200 克、盐 14 克。',
  ingredientGroups: [
    {
      name: '鲁邦种',
      items: [
        {
          name: '酸种',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 90, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 90, unit: 'g' },
        },
      ],
    },
    {
      name: '主面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 650, unit: 'g' },
          alternative: {
            name: '高筋面粉',
            amount: { quantity: 650, unit: 'g' },
          },
        },
        {
          name: '水',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '鲁邦种',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 14, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '45 克种加 90 克面粉和 90 克水，23°C 左右养 7 到 8 小时。',
    '取 200 克种，和 650 克面粉、500 克水、14 克盐混合。',
    '23–24°C 发酵 6 到 7 小时。',
    '260°C 盖盖烤 25 分钟，降到 230°C 揭盖再烤 6 到 8 分钟。',
  ],
  tips: [
    '种要先成熟再取 200 克，不是把 45 克直接和进面里。',
    '更细的失败案例她放在另一份付费笔记里，用量以这条公开简介为准。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=B-sX0L8jOz8',
    title: '酸种面包',
  },
};
