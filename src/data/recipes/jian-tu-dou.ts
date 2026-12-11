import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianTuDou: Recipe = {
  id: 'jian-tu-dou',
  name: '煎土豆',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两个大黑皮土豆。先煮到外熟里嫩，再加油和盐煎到外壳酥。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '黑皮土豆',
          amount: { quantity: 2, unit: '个' },
          note: '大的',
        },
        {
          name: '蔬菜油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '鸭油',
          amount: { quantity: 8, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
  ],
  steps: [
    '土豆对半或切块，冷水下锅，煮到外面刚熟、里面还带一点生。捞出沥干。',
    '平底锅里放蔬菜油和鸭油，中火把土豆煎到外壳焦酥。',
    '撒 2 克盐，翻匀即可。',
  ],
  tips: [
    '她强调不要生土豆直接下锅硬煎，否则外面硬、里面生。先煮再煎是这道菜的关键。',
    '盐只有 2 克。鸭油已经有味道，不用再加别的调料。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=ip-np8gtjM8',
    title: '煎土豆 Roasted Potatoes 只要四个原料 土豆油盐水 做到焦酥至极其实很容易',
  },
};
