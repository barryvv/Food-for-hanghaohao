import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanCaiDunNiuWei: Recipe = {
  id: 'suan-cai-dun-niu-wei',
  name: '酸菜炖牛尾',
  category: '家常菜',
  servings: 4,
  totalMinutes: 150,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '牛尾炖酸菜。',
  ingredientGroups: [
    {
      name: '炖',
      items: [
        {
          name: '牛尾',
          amount: { quantity: 1, unit: 'kg' },
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '香叶',
          amount: { quantity: 1, unit: '适量' },
          note: '几片',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '酸菜汤',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '粉丝',
          amount: { quantity: 1, unit: '小把' },
        },
      ],
    },
  ],
  steps: [
    '牛尾焯水，和洋葱、香叶、花椒、盐、酸菜汤一起炖到软。',
    '吃的时候下粉丝，盐再适量补。',
  ],
  tips: [
    '牛尾 1 公斤写在英文用量里。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=-D5Yhx8allM',
    title: '酸菜炖牛尾',
  },
};
