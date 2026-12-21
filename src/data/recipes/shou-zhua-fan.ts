import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouZhuaFan: Recipe = {
  id: 'shou-zhua-fan',
  name: '手抓饭',
  category: '主食',
  servings: 4,
  totalMinutes: 70,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '先会焖白饭：印度香米 500 毫升，水 1000 毫升，煮 12 分钟再焖 5 分钟。羊肉手抓饭的米也是 500 毫升，锅里液体一共 1000 毫升。',
  ingredientGroups: [
    {
      name: '白饭',
      items: [
        {
          name: '印度香米',
          amount: { quantity: 500, unit: 'ml' },
        },
        {
          name: '水',
          amount: { quantity: 1000, unit: 'ml' },
        },
      ],
    },
    {
      name: '手抓饭',
      items: [
        {
          name: '羊肉',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
          note: '腌肉',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.5, unit: '小勺' },
          note: '腌肉',
        },
        {
          name: '洋葱',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: [2, 3], unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '孜然',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
          note: '炖肉',
        },
        {
          name: '印度香米',
          amount: { quantity: 500, unit: 'ml' },
        },
        {
          name: '液体',
          amount: { quantity: 1000, unit: 'ml' },
          note: '锅里剩下的汤再加水，一共这么多',
        },
      ],
    },
  ],
  steps: [
    '白饭：500 毫升米加 1000 毫升水，煮 12 分钟，焖 5 分钟，开盖打散。',
    '羊肉用 1 小勺盐和半小勺小苏打抓一下。',
    '油炒洋葱和羊肉，加胡萝卜、1 小勺盐、孜然、香菜籽，倒 1 杯水把肉炖软。',
    '铺上 500 毫升米。汤不够就加水，锅里液体一共 1000 毫升。焖熟后开盖打散，再焖 5 分钟。',
  ],
  tips: [
    '米她用毫升量，不是克。',
    '炖肉的 1 杯水和最后那 1000 毫升不是两锅水，后者含剩下的汤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=2VRRTq7FhEA',
    title: '手抓饭',
  },
};
