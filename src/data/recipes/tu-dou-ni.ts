import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouNi: Recipe = {
  id: 'tu-dou-ni',
  name: '土豆泥',
  category: '家常菜',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三个黄皮土豆约 720 克。黄油和牛奶都是 120 克。想更稀再加 75 到 100 克重奶油。',
  ingredientGroups: [
    {
      name: '土豆泥',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 720, unit: 'g' },
          note: '约 3 个',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 120, unit: 'g' },
          note: '半杯',
        },
        {
          name: '细香葱',
          amount: { quantity: 1, unit: '小把' },
        },
        {
          name: '大蒜',
          amount: { quantity: 1, unit: '瓣' },
        },
        {
          name: '牛奶',
          amount: { quantity: 120, unit: 'g' },
          note: '不到半杯',
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '重奶油',
          amount: { quantity: [75, 100], unit: 'g' },
          note: '想更稀再加',
          optional: true,
        },
        {
          name: '薄荷叶',
          amount: { quantity: 1, unit: '适量' },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '土豆蒸或煮到能碾碎，趁热碾泥。',
    '拌入黄油、牛奶、蒜和半小勺盐。',
    '撒一把细香葱。更稀就加 75 到 100 克重奶油。',
  ],
  tips: [
    '黄油和牛奶按她选的 1 比 1。',
    '薄荷是装饰，没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=VRR49IFR5LI',
    title: '土豆泥 Mashed Potatoes',
  },
};
