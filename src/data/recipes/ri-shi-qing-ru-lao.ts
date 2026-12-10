import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const riShiQingRuLao: Recipe = {
  id: 'ri-shi-qing-ru-lao',
  name: '日式轻乳酪蛋糕',
  category: '烘焙',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '较难',
  summary: '长方形模具，120°C 慢烤一小时，再烤炙上色。蛋黄糊偏稀时可以加 5 克面粉。',
  ingredientGroups: [
    {
      name: '蛋糕',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
          note: '大鸡蛋，蛋黄蛋清分开',
        },
        {
          name: '牛奶',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '奶油奶酪',
          amount: { quantity: 160, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 35, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 25, unit: 'g' },
          note: '蛋黄糊偏稀时再加 5 克',
        },
        {
          name: '白醋',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '白糖',
          amount: { quantity: 40, unit: 'g' },
          note: '3 大勺',
        },
      ],
    },
  ],
  steps: [
    '奶油奶酪、黄油和牛奶小火化开，拌入蛋黄和面粉。糊太稀就加 5 克面粉。',
    '蛋白加白醋，糖分次打进，打到能拉出弯钩。',
    '轻拌后倒进她用的那种深一点的长方模，震出大气泡。',
    '预热 120°C 烤 60 分钟，再开烤炙约 3 分钟上色。',
    '出炉震一下，放凉后脱模。',
  ],
  tips: [
    '温度只有 120°C，时间要给够。火大了表面裂、里面还溏。',
    '这是她蛋糕系列的第四个配方，面粉比前一个轻乳酪少，不要把两份配方搅在一起。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=SyM3jMFjess',
    title: '日式轻乳酪蛋糕 Japanese Cheesecake',
  },
};
