import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const saoZiMian: Recipe = {
  id: 'sao-zi-mian',
  name: '臊子面',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '岐山臊子。牛肉、醋和辣椒面按她的勺和杯。面条做法指向她的手擀面。煮面的开水没有写毫升。',
  ingredientGroups: [
    {
      name: '肉臊',
      items: [
        {
          name: '牛肉碎',
          amount: { quantity: 500, unit: 'g' },
          alternative: {
            name: '五花肉',
            amount: { quantity: 500, unit: 'g' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '辣椒面',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '菜臊',
      items: [
        {
          name: '黄花菜',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '木耳',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '胡萝卜',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '豆腐干',
          amount: { quantity: 0.5, unit: '块' },
          note: '英文简介写成半杯',
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '漂菜',
      items: [
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '韭菜',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
      ],
    },
    {
      name: '红汤',
      items: [
        {
          name: '开水',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写毫升',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '鸡精',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '茶勺' },
        },
        {
          name: '辣椒油',
          amount: { quantity: 0.25, unit: '杯' },
        },
      ],
    },
  ],
  steps: [
    '面条用她手擀面那条的碱面配方，擀薄切细。',
    '牛肉碎炒散，加 1 茶勺盐、1 茶勺五香粉、1/4 杯辣椒面和 1 杯醋，收到入味。若用五花肉，先煸出油再放调料。',
    '黄花、木耳泡软，和胡萝卜、豆腐干一起炒，加 1 茶勺酱油。盐她说适量。',
    '鸡蛋摊成片，和葱、韭菜做漂菜。',
    '碗里放红汤的盐、鸡精、醋和辣椒油，冲入开水。捞进面条，浇肉臊和菜臊。',
  ],
  tips: [
    '肉臊里的醋是一整杯，红汤里的醋只有一茶勺，不要倒混。',
    '开水没有毫升数，按碗的大小冲。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rFzYiNk1HpQ',
    title: '臊子面',
  },
};
