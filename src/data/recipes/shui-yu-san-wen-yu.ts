import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shuiYuSanWenYu: Recipe = {
  id: 'shui-yu-san-wen-yu',
  name: '水浴三文鱼',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '鱼的重量她写适量。腌用 1/4 杯生抽、1 根葱、一小块姜。厚块 50°C 水浴 30 分钟，薄的 15 到 20 分钟。煎的盐、胡椒和淀粉没有用量。',
  ingredientGroups: [
    {
      name: '鱼',
      items: [
        {
          name: '三文鱼',
          amount: { quantity: 1, unit: '适量' },
          note: '去皮去骨',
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
          name: '生抽',
          amount: { quantity: 0.25, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '煎的时候撒',
        },
        {
          name: '黑胡椒',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鱼用葱、姜和 1/4 杯生抽腌。',
    '电饭锅或水浴保持 50°C。厚块 30 分钟，薄块 15 到 20 分钟。',
    '擦干，撒盐、胡椒和薄薄一层淀粉，每面煎 1 到 1.5 分钟。',
  ],
  tips: [
    '鱼没有克数。',
    '煎的三种粉也没有克数，按她说的撒一层。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ZngMJttLhOE',
    title: '煎三文鱼 电饭锅低温水浴法',
  },
};
