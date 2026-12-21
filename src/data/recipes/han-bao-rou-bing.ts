import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hanBaoRouBing: Recipe = {
  id: 'han-bao-rou-bing',
  name: '汉堡肉饼',
  category: '家常菜',
  servings: 6,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十二个肉饼。洋葱用盐水泡过再挤干，拌进 1 公斤带肥牛肉。面包和配菜没有用量。',
  ingredientGroups: [
    {
      name: '肉饼',
      items: [
        {
          name: '黄洋葱',
          amount: { quantity: 400, unit: 'g' },
          note: '一个大的',
        },
        {
          name: '盐',
          amount: { quantity: 20, unit: 'g' },
          note: '1 大勺，用来泡洋葱',
        },
        {
          name: '水',
          amount: { quantity: 500, unit: 'g' },
          note: '2 杯，用来泡洋葱',
        },
        {
          name: '牛肉碎',
          amount: { quantity: 1000, unit: 'g' },
          note: '带肥肉',
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '生抽',
          amount: { quantity: 5, unit: 'g' },
          note: '2/3 小勺',
        },
      ],
    },
    {
      name: '组装',
      items: [
        {
          name: '土豆面包',
          amount: { quantity: 1, unit: '适量' },
          note: '配方在她的土豆面包视频里',
        },
        {
          name: '切达奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '酸黄瓜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '白洋葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '西红柿',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '生菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蛋黄酱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黄芥末酱',
          amount: { quantity: 1, unit: '适量' },
          alternative: {
            name: '番茄酱',
            amount: { quantity: 1, unit: '适量' },
          },
        },
      ],
    },
  ],
  steps: [
    '洋葱切碎，泡进 500 克水加 20 克盐，抓一会儿，挤干。',
    '挤干的洋葱拌进牛肉，加 1 克黑胡椒和 5 克生抽。不要再加一勺盐，洋葱已经带盐。',
    '分成 12 份，压成厚饼，两面煎到自己要的熟度。',
    '夹进面包。奶酪和蔬菜她没有写克数。',
  ],
  tips: [
    '泡洋葱的 20 克盐大部分留在水里，挤干后再入肉。',
    '生抽只有 5 克。肉饼要靠肥牛肉本身的汁。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=j6QVg9I0BxE',
    title: '汉堡包 Cheeseburger',
  },
};
