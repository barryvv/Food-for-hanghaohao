import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const piSa: Recipe = {
  id: 'pi-sa',
  name: '披萨',
  category: '主食',
  servings: 4,
  totalMinutes: 1560,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '四个中等薄底。面团室温发酵 24 小时。配料她列了三种，都没有写克数，面团的克数是齐的。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 500, unit: 'g' },
          note: '3 杯加 1/3 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '橄榄油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '室温水',
          amount: { quantity: 350, unit: 'g' },
          note: '1 杯加 1/3 杯，再加 1 大勺和 1 小勺',
        },
      ],
    },
    {
      name: '玛格丽塔',
      items: [
        {
          name: '罐装整颗西红柿',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '马苏里拉奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '罗勒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '帕玛森干酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '奶酪披萨',
      items: [
        {
          name: '披萨酱',
          amount: { quantity: 1, unit: '适量' },
          alternative: {
            name: '意面酱',
            amount: { quantity: 1, unit: '适量' },
          },
        },
        {
          name: '马苏里拉奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '切达奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '牛排披萨',
      items: [
        {
          name: '牛排',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黑胡椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蓝奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '泡椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '意大利甜醋',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '酵母用水化开，和面粉、盐、橄榄油揉成团。醒 20 分钟后再揉到光滑，涂油，室温发酵 24 小时。',
    '排气，分成 4 份，滚圆，再发酵 2 小时。',
    '擀开，放上一种配料。三种配料不要叠在同一张饼上。配料分量她没写，按饼的大小铺薄。',
    '披萨石随烤箱预热到 288°C。饼放上去烤 5–6 分钟，再烤炙约 1 分钟。',
  ],
  tips: [
    '家庭烤箱到不了木火炉的温度。她用滚烫的石头和短时间来补。',
    '配料没有克数，菜谱里标成适量。面团的 500 克面粉和 350 克水不要改。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ATEnM1YPQQE',
    title: '披萨做法 Pizza Margherita, Cheese Pizza and Steak Pizza',
  },
};
