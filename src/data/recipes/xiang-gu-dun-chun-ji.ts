import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiangGuDunChunJi: Recipe = {
  id: 'xiang-gu-dun-chun-ji',
  name: '香菇炖春鸡',
  category: '家常菜',
  servings: 4,
  totalMinutes: 180,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一整只春鸡，慢炖。',
  ingredientGroups: [
    {
      name: '炖',
      items: [
        {
          name: '春鸡',
          amount: { quantity: 1, unit: '只' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 2, unit: '根' },
          note: '大的',
        },
        {
          name: '土豆',
          amount: { quantity: 3, unit: '个' },
          note: '大的',
        },
        {
          name: '鲜香菇',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '姜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '老抽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '胡椒',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '春鸡和胡萝卜、土豆、香菇、姜放进慢炖锅。',
    '老抽、淀粉、盐和胡椒适量调味，炖到软。',
  ],
  tips: [
    '姜、老抽、淀粉、盐和胡椒她只写了名字。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=1Njuf2beNpw',
    title: 'Whole Spring Chicken Stew with Shiitake Mushrooms',
  },
};
