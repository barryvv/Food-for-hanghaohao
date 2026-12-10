import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const boBing: Recipe = {
  id: 'bo-bing',
  name: '薄饼',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一次擀很多张。面里有 40 克黄油。分层靠刷油再粘干面粉，这两样没有用量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '开水',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '室温水',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 40, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
    {
      name: '分层',
      items: [
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '干面粉',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '开水烫面，再加室温水、酵母、黄油和盐，揉匀发酵。',
    '分成小剂，擀开。每张刷一层油，再粘一层干面粉，叠起来一起擀薄。',
    '切成约 20 张，平底锅烙熟。',
  ],
  tips: [
    '油和干面粉刷多少就粘多少。她没有写克数，所以不能改成固定的油酥比例。',
    '黄油是和进面里的 40 克，和分层用的油不是同一份。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_edTKRGk38Y',
    title: '薄饼快速制作 Quick Flatbread',
  },
};
