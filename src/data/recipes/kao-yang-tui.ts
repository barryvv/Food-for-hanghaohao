import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const kaoYangTui: Recipe = {
  id: 'kao-yang-tui',
  name: '烤羊腿',
  category: '家常菜',
  servings: 10,
  totalMinutes: 300,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一整条 4 到 5 公斤。隔夜腌。150°C 盖箔烤 4 小时，再 230°C 烤 10 分钟。',
  ingredientGroups: [
    {
      name: '羊腿',
      items: [
        {
          name: '羊腿',
          amount: { quantity: [4000, 5000], unit: 'g' },
        },
        {
          name: '孜然粉',
          amount: { quantity: 15, unit: 'g' },
          note: '粗',
        },
        {
          name: '香菜籽粉',
          amount: { quantity: 15, unit: 'g' },
          note: '粗',
        },
        {
          name: '辣椒碎',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '辣椒面',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '蒜粉',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '洋葱粉',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '味精',
          amount: { quantity: 10, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '羊腿用全部干料抹匀，冷藏过夜。',
    '包锡纸，150°C 不带风扇烤 4 小时。客人没到可以降到 93°C 保温。',
    '去掉锡纸，230°C 带风扇烤 10 分钟。',
  ],
  tips: [
    '辣椒碎和辣椒面是两样，15 克和 10 克。',
    '一条腿很大，份量按 4 到 5 公斤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=jwc45tdR0hQ',
    title: '烤羊腿',
  },
};
