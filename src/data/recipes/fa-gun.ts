import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const faGun: Recipe = {
  id: 'fa-gun',
  name: '法棍',
  category: '烘焙',
  servings: 4,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '四根。面粉、盐、酵母和水。室温发酵 1 小时并折叠，再冷藏过夜。约 285°C 带蒸汽烤 10–12 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '室温水',
          amount: { quantity: 340, unit: 'g' },
          note: '1 又 1/3 杯加 2 小勺',
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 450, unit: 'g' },
          note: '高筋也可以，3 杯',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，加入面粉和盐，搅到没有干粉。',
    '室温发酵 1 小时。第 30 分钟和第 60 分钟各拉伸折叠一次。',
    '盖上，冰箱过夜。',
    '第二天分成 4 份，滚圆，回温 40 分钟。整成法棍，再发酵 40 分钟。室温高于 21°C 就缩短。',
    '烤箱预热到约 285°C。割包，放入后往烤箱倒一点开水，烤 10–12 分钟。',
  ],
  tips: [
    '酵母她只写了 1/2 小勺，没有克数。',
    '蒸汽就是入炉后倒开水，她没有写毫升数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OgfG6QtdTEk',
    title: '法棍 Baguette',
  },
};
