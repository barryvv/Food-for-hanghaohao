import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaoYu: Recipe = {
  id: 'kao-yu',
  name: '烤鱼',
  category: '家常菜',
  servings: 3,
  totalMinutes: 180,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一条约一斤二两的鱼，隔夜用花椒盐水腌，再高温烤。表面的孜然和辣椒她没有写克数。',
  ingredientGroups: [
    {
      name: '腌鱼',
      items: [
        {
          name: '鱼',
          amount: { quantity: 600, unit: 'g' },
          note: '约一斤二两，罗非鱼或其他鱼',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
          note: '小块',
        },
        {
          name: '花椒',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '八角',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 25, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '生抽',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '水',
          amount: { quantity: 800, unit: 'g' },
          note: '3 杯加 1/4 杯',
        },
      ],
    },
    {
      name: '烤的时候',
      items: [
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 1, unit: '适量' },
          note: '她说以孜然和辣椒为主',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 1, unit: '适量' },
          note: '辅料',
          optional: true,
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: '适量' },
          note: '辅料',
          optional: true,
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '最后再撒一点点',
        },
      ],
    },
  ],
  steps: [
    '鱼收拾干净。葱姜、花椒、八角、25 克盐、15 克生抽和 800 克水煮开晾凉，把鱼腌过夜。',
    '捞出擦干，表面抹一点油。烤箱预热到 245°C，烤 25 分钟。',
    '撒上孜然粉和辣椒粉，香菜籽粉和花椒粉少放。同样温度再烤 5 分钟。',
    '打开烤炙 2–3 分钟。出炉后再撒一点点盐。',
  ],
  tips: [
    '腌鱼的盐已经有 25 克。最后撒的盐她只说一点点，所以分开写。',
    '表面辣椒和孜然没有克数，按「为主、为辅」来撒，不要倒一整罐。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=3GeG8wzJXdU',
    title: '烤鱼  BBQ Fish 从鱼背开鱼的方法和步骤',
  },
};
