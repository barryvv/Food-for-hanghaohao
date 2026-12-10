import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yangRouShuiJiao: Recipe = {
  id: 'yang-rou-shui-jiao',
  name: '羊肉水饺',
  category: '面食',
  servings: 7,
  totalMinutes: 120,
  activeMinutes: 70,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 70 个。水面是面粉的 48%。羊肉馅用 150 克肉汤打进去。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '饺子粉',
          amount: { quantity: 400, unit: 'g' },
          note: '包子粉也可以',
          alternative: {
            name: '中筋面粉',
            amount: { quantity: 400, unit: 'g' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 192, unit: 'g' },
          note: '面粉的 48%',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '大葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '羊后腿肉',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '肉汤',
          amount: { quantity: 150, unit: 'g' },
          note: '半杯加 1 大勺再加 2 小勺',
        },
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '花椒',
          amount: { quantity: 2, unit: '小勺' },
        },
      ],
    },
    {
      name: '蘸水',
      items: [
        {
          name: '生抽',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '花椒油',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '盐化进 192 克水，和面粉揉匀。觉得擀不开就盖上醒 10 分钟，不要先加很多水。',
    '羊肉剁碎，加肉汤、油、生抽、盐、姜和三样粉，搅上劲，再拌进葱。花椒可以煮水后只用味道，或按 2 小勺放。',
    '擀皮，包成约 70 个，水开后煮到浮起。',
    '蘸水按勺量调好，辣椒油随意。',
  ],
  tips: [
    '新手她建议用饺子粉。筋很强的中筋粉要把面和得稍软，否则擀不开。',
    '水就是 192 克。这是她写的 48%。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OBZVkExf27I',
    title: '羊肉水饺 Lamb Dumplings 如何把饺子做好',
  },
};
