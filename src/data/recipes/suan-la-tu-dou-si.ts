import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanLaTuDouSi: Recipe = {
  id: 'suan-la-tu-dou-si',
  name: '酸辣土豆丝',
  category: '家常菜',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个土豆。先用 30 克醋泡丝，炒的时候再加 5 克米醋。盐 2 克，可以按口味加。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '土豆',
          amount: { quantity: 2, unit: '个' },
          note: '红皮或白皮',
        },
        {
          name: '大辣椒',
          amount: { quantity: 1, unit: '适量' },
          note: '配色',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '白醋',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺，泡土豆丝，米醋也可以',
        },
      ],
    },
    {
      name: '炒',
      items: [
        {
          name: '油',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '半小勺',
        },
        {
          name: '干辣椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '米醋',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 3, unit: 'g' },
          note: '半小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '可按口味再加',
        },
      ],
    },
  ],
  steps: [
    '土豆切细丝，用 30 克白醋或米醋抓匀，泡一会儿，冲洗沥干。',
    '30 克油烧热，炸香 1 克花椒和 5 克干辣椒。',
    '下土豆丝和辣椒丝快炒，加 5 克米醋、3 克糖和 2 克盐。',
    '撒葱花，断生就出锅。',
  ],
  tips: [
    '泡丝的 30 克醋和炒菜的 5 克醋是两次。泡过的醋水要倒掉。',
    '盐她写 2 克或按口味。先放 2 克再尝。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=DwlD6gdXrF8',
    title: '酸辣土豆丝  烹饪基础系列 （3）',
  },
};
