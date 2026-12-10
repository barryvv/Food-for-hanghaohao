import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const luoBoSiBing: Recipe = {
  id: 'luo-bo-si-bing',
  name: '萝卜丝饼',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '八个软皮饼。面团很软，她是在手心里整理，不在案板上擀。馅用半个白萝卜，约 750 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '白萝卜',
          amount: { quantity: 750, unit: 'g' },
          note: '半个',
        },
        {
          name: '干虾仁',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '粉丝',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '红辣椒',
          amount: { quantity: 1, unit: '根' },
          alternative: {
            name: '甜椒',
            amount: { quantity: 0.25, unit: '个' },
          },
        },
        {
          name: '小葱',
          amount: { quantity: 4, unit: '根' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1.5, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: [0.25, 0.5], unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '面粉、水、酵母、盐和油和成很软的面团，发酵一会儿。',
    '萝卜擦丝，加一点盐抓过，挤干。虾仁和粉丝泡软切碎。热油炒香姜和辣椒，倒入萝卜、虾仁、粉丝、葱和调味，炒到萝卜变软，放凉。',
    '软面团分成 8 份，在手心里按开，包入馅，收口按扁。',
    '平底锅少油，两面烙熟。',
  ],
  tips: [
    '水面是 150 比 200，很软。她说不要放到案板上擀，会粘住。',
    '盐是 1/4 到 1/2 小勺，萝卜本身会出水，先少放。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=2Elfd71pTDI',
    title: '萝卜丝饼 Radish Cake',
  },
};
