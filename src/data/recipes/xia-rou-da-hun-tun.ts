import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const xiaRouDaHunTun: Recipe = {
  id: 'xia-rou-da-hun-tun',
  name: '虾肉大馄饨',
  category: '面食',
  servings: 6,
  totalMinutes: 80,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '较难',
  summary: '虾仁加鸡皮鸡腿。',
  ingredientGroups: [
    {
      name: '虾',
      items: [
        {
          name: '虾仁',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '小苏打',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '白醋',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '鸡皮',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '鸡腿肉',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 0.3333, unit: '小勺' },
        },
        {
          name: '味精',
          amount: { quantity: 0.3333, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.3333, unit: '小勺' },
        },
        {
          name: '十三香',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '蛋清',
          amount: { quantity: 1, unit: '个' },
        },
      ],
    },
    {
      name: '汤',
      items: [
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '味精',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '生抽',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '紫菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '虾皮',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '虾仁用小苏打和水抓打，白醋去腥，再剁。',
    '鸡皮鸡腿和调料拌进虾馅，包大馄饨。',
    '汤按小勺调味，配菜适量。',
  ],
  tips: [
    '皮可以买现成的，这条简介没有皮的用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=QD71BmeYGD4',
    title: '虾肉大馄饨',
  },
};
