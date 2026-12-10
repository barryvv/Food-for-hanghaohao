import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiDanGao: Recipe = {
  id: 'ji-dan-gao',
  name: '鸡蛋糕',
  category: '甜品',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '蒸的鸡蛋糕，不是烤箱戚风。四个鸡蛋，糖两大勺，低筋面粉半杯，油一大勺。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
        },
        {
          name: '白糖',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋和糖搅散，筛入低筋面粉，拌匀后加入油。',
    '倒进盘里，盖上。水开后中火蒸到竹签能戳透。',
    '关火后稍焖再开盖，避免回缩。',
  ],
  tips: [
    '面粉她只写了半杯，没有克数，就按半杯。',
    '这是蒸的。她说蒸汽能保住水分，不会像戚风那样塌。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=9rbwMkpdjQE',
    title: '鸡蛋糕',
  },
};
