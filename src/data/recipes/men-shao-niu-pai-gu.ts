import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const menShaoNiuPaiGu: Recipe = {
  id: 'men-shao-niu-pai-gu',
  name: '焖烧牛排骨',
  category: '家常菜',
  servings: 6,
  totalMinutes: 240,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '2 公斤牛肋排，也可以用牛尾或小腿。135°C 盖盖烤 3 小时，再放 5 个土豆开盖烤 45 分钟。热水没有用量。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '牛肋排',
          amount: { quantity: 2000, unit: 'g' },
          note: '后排或短排，牛尾、小腿也可以',
        },
        {
          name: '西红柿',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '洋葱',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '大蒜',
          amount: { quantity: 8, unit: '瓣' },
        },
        {
          name: '辣椒',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '西红柿膏',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '红糖',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '热水',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '土豆',
          amount: { quantity: 5, unit: '个' },
        },
      ],
    },
  ],
  steps: [
    '洋葱、蒜和辣椒炒香，加入西红柿和 1 大勺西红柿膏。',
    '放入 2 公斤排骨、1/4 杯生抽、1 大勺红糖、半小勺黑胡椒、半小勺盐、1 大勺油，加热水。水量她没写。',
    '盖上，135°C 烤 3 小时。',
    '放入 5 个土豆，开盖再烤 45 分钟。',
  ],
  tips: [
    '她说炉灶也能炖，但烤箱让露出汤面的肉微焦，味道更好。',
    '热水是适量，不要自己定死一锅水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=qNXLN--WeYk',
    title: '焖烧牛排骨 Braised Beef Ribs',
  },
};
