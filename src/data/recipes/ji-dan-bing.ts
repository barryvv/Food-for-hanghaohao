import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiDanBing: Recipe = {
  id: 'ji-dan-bing',
  name: '鸡蛋饼',
  category: '主食',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '面糊倒进模具，220°C 烤 20 分钟。葱花、辣椒和黑芝麻撒在表面。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
          note: '室温，约 165 克',
        },
        {
          name: '温牛奶',
          amount: { quantity: 167, unit: 'g' },
          note: '2/3 杯',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 92, unit: 'g' },
          note: '半杯加 1 汤勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 茶勺',
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 汤勺',
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '新鲜辣椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '黑芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋打散，加入温牛奶、面粉、盐和油，搅到没有干粉。',
    '模具刷油，倒入面糊，撒葱花、辣椒和黑芝麻。',
    '烤箱预热到 220°C，烤 20 分钟，到表面定型、边缘上色。',
  ],
  tips: [
    '鸡蛋她按 3 个、约 165 克写。鸡蛋偏小就不要再加面粉。',
    '葱、辣椒和芝麻没有用量，只撒在表面。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=pW9tE2Il6gc',
    title: '鸡蛋饼 不要问我为什么 面粉就是这么神奇',
  },
};
