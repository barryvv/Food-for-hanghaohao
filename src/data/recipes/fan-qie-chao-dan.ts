import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fanQieChaoDan: Recipe = {
  id: 'fan-qie-chao-dan',
  name: '番茄炒蛋',
  category: '家常菜',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三个番茄、三个鸡蛋。打进鸡蛋的盐，英文简介写的是 1 克。酱油 5 克，出锅盐 4 克。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '番茄',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '打进鸡蛋。中文简介写适量，英文简介写 1 克',
        },
        {
          name: '小葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '酱油',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '炒的时候放',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡蛋加 1 克盐打散。番茄切块，葱切末。',
    '油热后倒入蛋液，炒到刚凝固就盛出。',
    '余油下番茄，炒出汁，加 5 克酱油和 4 克盐。',
    '倒回鸡蛋，拌匀，撒葱出锅。',
  ],
  tips: [
    '两处盐不要合成 5 克一次放进鸡蛋。1 克在蛋里，4 克在番茄汁里。',
    '酱油只有 5 克，这道菜是淡的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=k_YkQSTvjLk',
    title: '番茄炒蛋 烹饪基础系列（2）',
  },
};
