import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const maJiangLiangPi: Recipe = {
  id: 'ma-jiang-liang-pi',
  name: '麻酱凉皮',
  category: '凉菜',
  servings: 3,
  totalMinutes: 80,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '四张皮、两碗调料。面粉两杯，水先 1.5 杯再加 1/4 杯。豆芽、黄瓜、芝麻酱、辣子和醋没有用量。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1.5, unit: '杯' },
          note: '第一次',
        },
        {
          name: '水',
          amount: { quantity: 0.25, unit: '杯' },
          note: '第二次，可再调',
        },
      ],
    },
    {
      name: '蒜水',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 3, unit: '瓣' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '黄豆芽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黄瓜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '芝麻酱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、1/4 小勺盐和 1.5 杯水和成稠糊，再加 1/4 杯水调到能摊。用擀面杖搅，不要用打蛋器打进气泡。',
    '醒到筋出来，摊薄蒸熟，切条。',
    '蒜、半大勺盐、一点香油和一杯水调成蒜水。',
    '配上豆芽、黄瓜、芝麻酱、油泼辣子和醋。这几样她没写用量。',
  ],
  tips: [
    '第二次的水可以再调，1/4 杯是起点。',
    '芝麻酱是这道凉皮的主味，但简介没给克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Ev8jCSlZi30',
    title: '西安麻酱凉皮',
  },
};
