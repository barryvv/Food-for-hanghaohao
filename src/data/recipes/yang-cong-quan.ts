import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yangCongQuan: Recipe = {
  id: 'yang-cong-quan',
  name: '洋葱圈',
  category: '家常菜',
  servings: 3,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两个甜洋葱或白洋葱。面糊是 200 克水、60 克白醋、100 克面粉。脆粉另有一份。先 165°C 再 190°C。',
  ingredientGroups: [
    {
      name: '洋葱',
      items: [
        {
          name: '洋葱',
          amount: { quantity: 2, unit: '个' },
          note: '甜的或白的',
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '水',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '白醋',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '面粉',
          amount: { quantity: 100, unit: 'g' },
        },
      ],
    },
    {
      name: '脆炸粉',
      items: [
        {
          name: '面粉',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.25, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '洋葱切圈，撒半小勺盐。',
    '先挂水、醋、面粉的糊，再裹面粉和淀粉的脆粉。',
    '165°C 炸定型，再 190°C 炸酥。',
  ],
  tips: [
    '两层面粉不要合成一盆。',
    '醋在面糊里，是为了挂得住。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Ijr7QfzPc14',
    title: '洋葱圈',
  },
};
