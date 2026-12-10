import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kuDaiMian: Recipe = {
  id: 'ku-dai-mian',
  name: '裤带面',
  category: '面食',
  servings: 3,
  totalMinutes: 70,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '三碗油泼宽面。面团按三碗和，碗里的青菜、酱油和辣椒按她写的每碗用量乘三。',
  ingredientGroups: [
    {
      name: '面条',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 365, unit: 'g' },
          note: '蓬松量 2.5 杯',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '室温水',
          amount: { quantity: 191, unit: 'g' },
          note: '3/4 杯加 1 茶勺',
        },
      ],
    },
    {
      name: '每碗浇头 ×3',
      items: [
        {
          name: '青菜',
          amount: { quantity: 3, unit: '根' },
          note: '她写每碗 1 根',
        },
        {
          name: '酱油',
          amount: { quantity: 3, unit: '小勺' },
          note: '每碗 1 小勺',
        },
        {
          name: '葱',
          amount: { quantity: 1.5, unit: '根' },
          note: '每碗半根',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 3, unit: '小勺' },
          note: '每碗 1 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 0.75, unit: '小勺' },
          note: '每碗 1/4 小勺，可再加',
        },
        {
          name: '油',
          amount: { quantity: 3, unit: '大勺' },
          note: '每碗 1 大勺，烧热泼上',
        },
      ],
    },
  ],
  steps: [
    '盐化进水里，和面粉揉匀，盖上醒到能扯。',
    '分成 3 份，擀或扯成宽面，煮熟后每人一碗。',
    '青菜烫熟垫在面上。每碗放 1 小勺酱油、半根葱、1 小勺辣椒粉和 1/4 小勺盐。',
    '每碗泼 1 大勺热油，拌开。',
  ],
  tips: [
    '菜单里已有一道家里的油泼面，这道按她的杯量和克数，菜名用视频里的裤带面。',
    '辣椒和酱油是按碗给的。三碗就乘三，不要把三碗的油泼进一碗里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=38XuHv8Rgig',
    title: '油泼面 /  裤带面   简单和面的技巧',
  },
};
