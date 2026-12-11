import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanRongXiaRen: Recipe = {
  id: 'suan-rong-xia-ren',
  name: '蒜蓉虾仁',
  category: '家常菜',
  servings: 4,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '600 克老虎虾或小虾仁。橄榄油 1/4 杯，黄油 2 大勺，蒜 8 瓣。不要加热过头。',
  ingredientGroups: [
    {
      name: '虾',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 600, unit: 'g' },
          note: '宴客用大老虎虾',
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '鸡精',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '大蒜',
          amount: { quantity: 8, unit: '瓣' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.25, unit: '个' },
        },
        {
          name: '欧芹',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '虾仁用半小勺盐、1/4 小勺胡椒和鸡精抓一下。',
    '橄榄油和黄油把 8 瓣蒜和 1/4 个洋葱炒香。',
    '下虾仁，变色就出锅，撒欧芹。',
  ],
  tips: [
    '虾一老就会缩。',
    '欧芹没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=FWG_1oZTcS0',
    title: '蒜蓉虾仁',
  },
};
