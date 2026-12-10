import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuNaiXiaoManTou: Recipe = {
  id: 'niu-nai-xiao-man-tou',
  name: '牛奶小馒头',
  category: '面食',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '八个小馒头。包子粉用 215 克冷牛奶。筋比较强的中筋粉改成 190 克，否则容易塌。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '冷牛奶',
          amount: { quantity: 215, unit: 'g' },
          note: '包子粉、大包粉。筋强的中筋粉改成 190 克',
        },
        {
          name: '酵母',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '面粉',
          amount: { quantity: 300, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进冷牛奶，和 300 克面粉揉匀。',
    '发酵到变大，分成 8 个，揉圆再醒一会儿。',
    '水开后小火蒸熟。关火后不要马上开盖。',
  ],
  tips: [
    '她说减水、小火蒸，最能避免开盖塌陷。',
    '两套牛奶量不要叠在一起用。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ml3R3GqnmUQ',
    title: '馒头为什么塌陷',
  },
};
