import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuRouPaoMo: Recipe = {
  id: 'niu-rou-pao-mo',
  name: '牛肉泡馍',
  category: '主食',
  servings: 4,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '坨坨馍加香料牛肉汤。',
  ingredientGroups: [
    {
      name: '汤底香料',
      items: [
        {
          name: '花椒',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '小茴香',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '骨头',
          amount: { quantity: 1, unit: '适量' },
          note: '她没写斤两',
        },
      ],
    },
    {
      name: '坨坨馍',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 4, unit: '杯' },
        },
        {
          name: '冰块',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '苏打粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1.75, unit: '杯' },
        },
      ],
    },
    {
      name: '下碗',
      items: [
        {
          name: '黄花菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '木耳',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '粉丝',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '花椒和小茴香中小火炖骨头 2 小时，再小火炖肉 1.5 小时。',
    '面粉、冰块、酵母、盐、苏打和水在半小时内和成、烙成死面似的坨坨馍。',
    '馍掰开，和黄花、木耳、粉丝、肉片一起下汤。',
  ],
  tips: [
    '骨头没有写重量。掌握不了发酵可以去掉酵母和冰块，只用苏打和盐。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=lxcHCgObobg',
    title: '西安牛羊肉泡馍 (3) 牛肉泡馍',
  },
};
