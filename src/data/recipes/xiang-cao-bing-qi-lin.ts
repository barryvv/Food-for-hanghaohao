import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangCaoBingQiLin: Recipe = {
  id: 'xiang-cao-bing-qi-lin',
  name: '香草冰淇淋',
  category: '甜品',
  servings: 8,
  totalMinutes: 480,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '不用冰淇淋机。重奶油 500 克分两次加。冷藏 4 小时，冷冻中间再打一次。',
  ingredientGroups: [
    {
      name: '冰淇淋',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 6, unit: '个' },
        },
        {
          name: '重奶油',
          amount: { quantity: 500, unit: 'g' },
          note: '脂肪约 35%，2 杯，分两次加',
        },
        {
          name: '牛奶',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '糖',
          amount: { quantity: 120, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '香草膏',
          amount: { quantity: 8, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
  ],
  steps: [
    '蛋黄先和大约一半奶油拌匀，再加入剩下的奶油、牛奶、糖和香草膏。',
    '隔水加热到变稠，放凉，冷藏至少 4 小时。',
    '用手持搅拌器打进气泡，冷冻 2.5–3 小时。',
    '再打散一次，然后放回冷冻室。',
  ],
  tips: [
    '奶油要分两次。她的步骤是先把蛋黄和一部分奶油混在一起。',
    '没有冰淇淋机，靠两次打发把气打进去。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=IQ-t8eSSD3Y',
    title: '香草冰淇淋 Vanilla Ice Cream 经典冰淇淋 手工制作',
  },
};
