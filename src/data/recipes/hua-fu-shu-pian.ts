import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const huaFuShuPian: Recipe = {
  id: 'hua-fu-shu-pian',
  name: '华夫薯片',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个黑皮土豆。先用 45 克白醋泡，再炸两次。盐适量。',
  ingredientGroups: [
    {
      name: '薯片',
      items: [
        {
          name: '黑皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '白醋',
          amount: { quantity: 45, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '土豆切成格子片，用 45 克白醋泡。',
    '擦干，热油炸到定型，捞出。',
    '油温再高一点复炸到酥，撒盐。',
  ],
  tips: [
    '醋是为了更脆，不是做成酸的。',
    '盐没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=NnJ8c0dJQY0',
    title: '华夫薯片',
  },
};
