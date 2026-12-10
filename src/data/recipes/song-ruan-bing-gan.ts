import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const songRuanBingGan: Recipe = {
  id: 'song-ruan-bing-gan',
  name: '松软饼干',
  category: '烘焙',
  servings: 6,
  totalMinutes: 40,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十二个。两样面粉各 150 克，鲜奶油 375 克。220°C 烤 16 到 18 分钟。',
  ingredientGroups: [
    {
      name: '饼干',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '泡打粉',
          amount: { quantity: 8, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '鲜奶油',
          amount: { quantity: 375, unit: 'g' },
          note: '脂肪约 35%，1.5 杯，另有 2 大勺可作调整',
        },
      ],
    },
  ],
  steps: [
    '干料先混匀，再倒入鲜奶油，拌到没有干粉。',
    '移到案上，压扁折叠几次，擀开，压出圆饼。',
    '预热 220°C 烤 16 到 18 分钟。',
  ],
  tips: [
    '奶油同时充当水和油，所以不再另加黄油。',
    '375 克是起点，她留了 2 大勺作调整。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=0WTVjgDHQE0',
    title: '香甜松软的早餐饼干 Cream Biscuits',
  },
};
