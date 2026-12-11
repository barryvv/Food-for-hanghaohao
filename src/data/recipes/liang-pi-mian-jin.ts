import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangPiMianJin: Recipe = {
  id: 'liang-pi-mian-jin',
  name: '洗面筋',
  category: '面食',
  servings: 6,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '岐山擀面皮系列里洗面筋这一步。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 6, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 2.25, unit: '杯' },
          note: '不够再加 2 大勺',
        },
      ],
    },
  ],
  steps: [
    '面粉加水揉成面团，再加水把淀粉洗出去，留下面筋。',
    '洗出的面筋留着做凉皮的配菜。',
  ],
  tips: [
    '这是系列的第二段，只有洗面筋的用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=LrHDzlZSp18',
    title: '西安凉皮 岐山擀面皮 洗面筋（2）',
  },
};
