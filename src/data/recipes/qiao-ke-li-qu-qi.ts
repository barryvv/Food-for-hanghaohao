import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qiaoKeLiQuQi: Recipe = {
  id: 'qiao-ke-li-qu-qi',
  name: '巧克力曲奇',
  category: '烘焙',
  servings: 10,
  totalMinutes: 30,
  activeMinutes: 15,
  timeApproximate: true,
  difficulty: '简单',
  summary: '大约 30 块，黄油不用打发。',
  ingredientGroups: [
    {
      name: '饼干',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 0.75, unit: '杯' },
          note: '融化',
        },
        {
          name: '白糖',
          amount: { quantity: 1.5, unit: '杯' },
        },
        {
          name: '糖蜜',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 2, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '小苏打',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '巧克力豆',
          amount: { quantity: 1, unit: '适量' },
          note: '烤之前表面再放 2 到 3 颗',
        },
      ],
    },
  ],
  steps: [
    '黄油和糖拌匀，加鸡蛋、蛋黄和糖蜜。',
    '拌入面粉、盐和小苏打，再拌巧克力豆。',
    '搓成小球，略压扁。175 度烤 12 到 15 分钟。',
  ],
  tips: [
    '巧克力豆的总量她没写，只说全部加进去，表面再放 2 到 3 颗。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=RcQPRqhDGSs',
    title: 'How to Make Chocolate Chip Cookies',
  },
};
