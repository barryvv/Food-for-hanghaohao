import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanRongXiLanHua: Recipe = {
  id: 'suan-rong-xi-lan-hua',
  name: '蒜蓉西兰花',
  category: '家常菜',
  servings: 2,
  totalMinutes: 20,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一颗西兰花蒸熟，不用焯水。鸡汤分两次加，每次 1/4 杯。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '西兰花',
          amount: { quantity: 1, unit: '颗' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '大蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '鸡汤',
          amount: { quantity: 0.25, unit: '杯' },
          note: '第一次',
        },
        {
          name: '鸡汤',
          amount: { quantity: 0.25, unit: '杯' },
          note: '第二次',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '西兰花改刀，蒸到刚熟，不要下水焯。',
    '蒜和干辣椒用第一次的 1/4 杯鸡汤炒香。',
    '下西兰花，再加 1/4 杯鸡汤、1 小勺淀粉和 1/4 小勺盐，收到薄汁。',
  ],
  tips: [
    '鸡汤是两次各 1/4 杯。',
    '她用蒸代替焯水，是为了少带走维生素，也让花球更脆。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=T9ujysGFgYw',
    title: '蒜蓉西兰花 Garlic Broccoli',
  },
};
