import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yuTangHuoGuo: Recipe = {
  id: 'yu-tang-huo-guo',
  name: '鱼汤火锅',
  category: '汤羹',
  servings: 4,
  totalMinutes: 150,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '汤底是 450 克青斑。开水没有毫升。涮菜她只列了种类，没有用量。蘸料里芝麻酱 70 克。',
  ingredientGroups: [
    {
      name: '汤',
      items: [
        {
          name: '青斑',
          amount: { quantity: 450, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺，抹鱼',
        },
        {
          name: '油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '开水',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱白',
          amount: { quantity: 20, unit: 'g' },
          note: '3 小段',
        },
        {
          name: '生姜',
          amount: { quantity: 30, unit: 'g' },
          note: '一大块',
        },
        {
          name: '白胡椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺，汤好了再放',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
    {
      name: '蘸料',
      items: [
        {
          name: '豆腐乳',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '芝麻酱',
          amount: { quantity: 70, unit: 'g' },
          note: '3 大勺',
        },
        {
          name: '水',
          amount: { quantity: 50, unit: 'g' },
          note: '左右，3 到 4 大勺',
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '花生碎',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '涮菜',
      items: [
        {
          name: '羊肉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '牛肉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '牛百叶',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '鱼丸',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '虾丸',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '炸面筋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油条',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '豆制品',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蔬菜',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鱼抹 2 克盐，10 克油把皮煎上色，倒开水，加葱白、姜和 1 克白胡椒。',
    '小火约 2 小时，汤变白、浓一些。再加 4 克盐和 1 克胡椒粉。开水她没写毫升。',
    '豆腐乳和 70 克芝麻酱用大约 50 克水分次调开。',
    '涮菜按一桌来备，她没有写克数。',
  ],
  tips: [
    '抹鱼的 2 克盐和后来汤里的 4 克盐是两次。',
    '蘸料的水是 50 克左右，调到芝麻酱能拌开。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=8Anl7NybqJk',
    title: '火锅 Hot Pot',
  },
};
