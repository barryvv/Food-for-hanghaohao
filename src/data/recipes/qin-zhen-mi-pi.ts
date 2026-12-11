import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qinZhenMiPi: Recipe = {
  id: 'qin-zhen-mi-pi',
  name: '秦镇米皮',
  category: '主食',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '粘米粉烫熟，不用泡米。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '粘米粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '开水',
          amount: { quantity: 1, unit: '杯' },
          note: '先和温水',
        },
        {
          name: '温水',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '开水',
          amount: { quantity: 2, unit: '杯' },
          note: '再冲',
        },
      ],
    },
    {
      name: '调味',
      items: [
        {
          name: '水',
          amount: { quantity: 1.5, unit: '杯' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '大料',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蒜',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '黄豆芽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '芹菜叶',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '粘米粉用一杯开水加半杯温水搅开，再慢慢冲两杯开水。',
    '糊摊开蒸熟，切条。',
    '1.5 杯水加花椒和大料煮开，关火放蒜泥过滤。吃的时候一勺醋、两勺盐水、一大勺辣子油。',
  ],
  tips: [
    '配菜她写适量。盐水是上面那锅调味水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=xxcISi2stJ0',
    title: '秦镇米皮',
  },
};
