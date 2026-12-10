import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangSuNiuRouBing: Recipe = {
  id: 'xiang-su-niu-rou-bing',
  name: '香酥牛肉饼',
  category: '面食',
  servings: 5,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '九个陕西牛肉饼。面团略硬，碱面可以不放。葱有 250 克，和牛肉一层层卷在一起。',
  ingredientGroups: [
    {
      name: '面皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 450, unit: 'g' },
          note: '3 杯',
        },
        {
          name: '油',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克，可以不放',
          optional: true,
        },
        {
          name: '水',
          amount: { quantity: 230, unit: 'g' },
          note: '3/4 杯加 3 大勺，揉到中等偏硬',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '3/4 小勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '生姜',
          amount: { quantity: 10, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '葱',
          amount: { quantity: 250, unit: 'g' },
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 35, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
  ],
  steps: [
    '面粉、24 克油、2 克盐和 230 克水和成偏硬的面团。碱面想放就放 1/8 小勺。',
    '牛肉碎加花椒粉、五香粉、辣椒粉、4 克盐、姜和 12 克油。葱切末，和肉拌在一起。',
    '35 克面粉和 50 克油调成油酥。面皮抹油酥，铺上肉葱，卷紧，做成 9 个饼。',
    '平底锅多放一点油，煎到外皮焦酥、里面的葱和肉熟了。',
  ],
  tips: [
    '水可以微调，目标是中等偏硬。230 克是起点。',
    '五香粉和辣椒粉都不到 1 克，按 1/4 小勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=4CvZGm2l3UM',
    title: '香酥牛肉饼 Niu Rou Bing',
  },
};
