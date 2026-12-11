import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xianLvDouSuBing: Recipe = {
  id: 'xian-lv-dou-su-bing',
  name: '咸绿豆酥饼',
  category: '面食',
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 60,
  timeApproximate: true,
  difficulty: '较难',
  summary: '十六个。水油皮和油酥分开揉。馅是 227 克去皮绿豆，先 190°C 烤 5 分钟，再 165°C 烤 15 分钟。',
  ingredientGroups: [
    {
      name: '水油皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '1 又 1/3 杯',
        },
        {
          name: '糖',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '水',
          amount: { quantity: 95, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '油',
          amount: { quantity: 45, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 110, unit: 'g' },
          note: '2/3 杯加 1 大勺',
        },
        {
          name: '油',
          amount: { quantity: 45, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
    {
      name: '绿豆馅',
      items: [
        {
          name: '去皮绿豆',
          amount: { quantity: 227, unit: 'g' },
          note: '一包',
        },
        {
          name: '红葱头',
          amount: { quantity: 90, unit: 'g' },
          note: '约 3 个',
        },
        {
          name: '油',
          amount: { quantity: 60, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '糖',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: 'g' },
          note: '1/8 小勺',
        },
      ],
    },
  ],
  steps: [
    '绿豆蒸或煮到软，和红葱头、60 克油、糖、盐、胡椒炒成馅，放凉。',
    '水油皮和油酥分别揉好。油酥包进水油皮，擀开折叠，再包馅。',
    '预热 190°C 烤 5 分钟，降到 165°C 再烤 15 分钟。',
  ],
  tips: [
    '皮里的油和馅里的 60 克油是两份。英文配料表把馅里的油漏掉了，中文有 60 克。',
    '绿豆是 227 克，她按一包写的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=DEuyrQS5bK4',
    title: '咸绿豆酥饼 Mung Bean Pastry',
  },
};
