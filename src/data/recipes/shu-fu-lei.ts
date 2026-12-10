import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuFuLei: Recipe = {
  id: 'shu-fu-lei',
  name: '舒芙蕾',
  category: '甜品',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '较难',
  summary: '四个 8 盎司小模。205°C 烤 13 分钟。模具用 10 克黄油和 1 大勺糖先抹好。',
  ingredientGroups: [
    {
      name: '模具',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 10, unit: 'g' },
          note: '抹模',
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '大勺' },
          note: '抹模',
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
          note: '蛋黄蛋清分开',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 45, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 20, unit: 'g' },
          alternative: {
            name: '中筋面粉',
            amount: { quantity: 20, unit: 'g' },
          },
        },
        {
          name: '牛奶',
          amount: { quantity: 160, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '糖粉',
          amount: { quantity: 1, unit: '小勺' },
          note: '出炉后筛在表面',
        },
      ],
    },
  ],
  steps: [
    '模具用 10 克黄油抹匀，再滚上 1 大勺糖。',
    '45 克黄油化开，拌入面粉和牛奶，煮成厚糊，离火拌入蛋黄和 60 克糖。',
    '蛋白打到能立住。拌进蛋黄糊，倒进模具，刮平。',
    '预热 205°C 烤 13 分钟。马上筛一点糖粉。',
  ],
  tips: [
    '她说糊做好后可以在冰箱放几小时，不必争分夺秒。',
    '回缩了还可以再送进烤箱膨一次，只是没有第一次高。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=wpj2sppTEzk',
    title: '舒芙蕾 Soufflé',
  },
};
