import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shaoNanGua: Recipe = {
  id: 'shao-nan-gua',
  name: '烧南瓜',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '一个绿皮小南瓜，不加水。25 克油和 15 克酱油，靠南瓜自己的水气焖熟。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        {
          name: '绿皮小南瓜',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '酱油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '南瓜去籽，切块。',
    '锅里放 25 克油，煎到边缘微黄。',
    '加 15 克酱油和葱，盖上，用小火焖到南瓜软、底部有一点焦香。中途不要加水。',
  ],
  tips: [
    '她这道菜的要点就是不加水。加了水就变成炖南瓜。',
    '酱油只有 15 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=pQvLgXIjrww',
    title: '无水烧南瓜 甘面 香甜 你确定不是烤出来的吗？',
  },
};
