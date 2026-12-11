import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fanQieTuDouTang: Recipe = {
  id: 'fan-qie-tu-dou-tang',
  name: '番茄土豆汤',
  category: '汤羹',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四五碗。西红柿约 600 克。土豆两个，没有克数。盐 1 小勺，橄榄油 3 大勺。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '西红柿',
          amount: { quantity: 600, unit: 'g' },
          note: '约 5 个，罐头西红柿也可以',
        },
        {
          name: '洋葱',
          amount: { quantity: 1, unit: '个' },
          note: '小的',
        },
        {
          name: '大蒜',
          amount: { quantity: [2, 3], unit: '瓣' },
        },
        {
          name: '橄榄油',
          amount: { quantity: 3, unit: '大勺' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: '小撮' },
        },
        {
          name: '罗勒',
          amount: { quantity: 1, unit: '片' },
          note: '几片',
        },
        {
          name: '帕玛森奶酪',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '细面条',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '橄榄油炒洋葱和蒜，下西红柿炒出汁。',
    '放入土豆和 1 小勺盐，加水煮到土豆软，压一部分让汤变稠。水量她没写。',
    '撒罗勒。帕玛森和细面她写几片、几根，按适量。',
  ],
  tips: [
    '黑胡椒是一小撮。',
    '这汤靠土豆淀粉变稠，不是勾芡。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=s2R4V7kS8Y0',
    title: '番茄土豆汤',
  },
};
