import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhengManTou: Recipe = {
  id: 'zheng-man-tou',
  name: '蒸馒头',
  category: '面食',
  servings: 8,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '八个约二两的大馒头。先发一盆软面，再戗进干面粉，碱水在最后揉进去。',
  ingredientGroups: [
    {
      name: '发酵面',
      items: [
        {
          name: '温水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '蓬松量约 2 又 3/4 杯',
        },
      ],
    },
    {
      name: '戗面',
      items: [
        {
          name: '碱面',
          amount: { quantity: 0.5, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '温水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 汤勺，用来化碱',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '约 1 杯',
        },
      ],
    },
  ],
  steps: [
    '酵母化进 250 克温水，和 400 克面粉揉成团，发酵到明显变大。',
    '0.5 克碱面化进 15 克温水。发好的面里倒入碱水，再戗进 150 克干面粉，揉到表面光滑。',
    '分成 8 个，揉圆，醒一会儿。',
    '凉水上锅，水开后中火蒸熟。关火焖几分钟再开盖。',
  ],
  tips: [
    '碱只有 0.5 克。多了会发黄、有碱味。',
    '第二次的 150 克面粉是戗进去的，不是和第一盆面一起和。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uHdFea95PLU',
    title: '蒸馒头 松软香甜  回味无穷 只要三种原料',
  },
};
