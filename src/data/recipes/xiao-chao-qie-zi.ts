import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaoChaoQieZi: Recipe = {
  id: 'xiao-chao-qie-zi',
  name: '小炒茄子',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三根茄子先蒸，再泡进 750 毫升水加 3 大勺白醋。肉碎 50 克。盐她写的是一小撮。',
  ingredientGroups: [
    {
      name: '茄子',
      items: [
        {
          name: '茄子',
          amount: { quantity: 3, unit: '根' },
        },
        {
          name: '水',
          amount: { quantity: 750, unit: 'ml' },
          note: '泡茄子',
        },
        {
          name: '白醋',
          amount: { quantity: 3, unit: '大勺' },
          note: '加进泡茄子的水',
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '姜末',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蒜末',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '豆豉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '青椒',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '肉碎',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
      ],
    },
    {
      name: '酱汁',
      items: [
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小撮' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '茄子大火蒸熟。',
    '放进 750 毫升水加 3 大勺白醋里泡一下，捞出。',
    '2 大勺油炒香姜、蒜、豆豉，下肉碎和青椒。',
    '放入茄子，淋蚝油、生抽、一小撮盐和淀粉水，快炒出锅。',
  ],
  tips: [
    '她说紫色靠高温和酸。蒸完要过醋水，炒的时间要短。',
    '盐是一小撮，没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=m9d-1QqbCOU',
    title: '小炒茄子',
  },
};
