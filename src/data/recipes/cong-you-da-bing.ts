import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congYouDaBing: Recipe = {
  id: 'cong-you-da-bing',
  name: '葱油大饼',
  category: '面食',
  servings: 4,
  totalMinutes: 120,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '发面大饼，外皮焦、内层软。油酥用葱白，不是整根青葱。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 390, unit: 'g' },
          note: '2.5 杯',
        },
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
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '油',
          amount: { quantity: 22, unit: 'g' },
          note: '2 汤勺',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '面粉',
          amount: { quantity: 80, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '葱白',
          amount: { quantity: 30, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 茶勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，和面粉、盐、22 克油揉匀，发酵到松软。',
    '50 克油、80 克面粉、30 克葱白和 4 克盐拌成油酥。',
    '面团擀开，抹油酥，卷起盘成大饼，再擀开。',
    '平底锅盖上烙，两面都要烙到外皮焦、里面熟。',
  ],
  tips: [
    '面里的盐是 2 克，油酥里的盐是 4 克。',
    '葱只要葱白 30 克。绿叶水分多，层次容易蒸湿。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=nZXCXZ8JpJ8',
    title: '葱油大饼 内层松软无比 外皮焦酥至极',
  },
};
