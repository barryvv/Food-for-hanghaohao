import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouLaoBing: Recipe = {
  id: 'tu-dou-lao-bing',
  name: '土豆烙饼',
  category: '主食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '热土豆和两杯面粉。',
  ingredientGroups: [
    {
      name: '饼',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '黄皮土豆',
          amount: { quantity: 4, unit: '个' },
          note: '中等大小，煮到很烫再和面',
        },
      ],
    },
  ],
  steps: [
    '土豆煮熟，趁热和面粉揉成团。',
    '分成饼，烙到两面熟。',
  ],
  tips: [
    '她说土豆的热气会让面粉吸够水，饼才软。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uWyOsbPK5RE',
    title: 'Potato Flatbread / Roti',
  },
};
