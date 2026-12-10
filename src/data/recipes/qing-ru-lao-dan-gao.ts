import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qingRuLaoDanGao: Recipe = {
  id: 'qing-ru-lao-dan-gao',
  name: '轻乳酪蛋糕',
  category: '烘焙',
  servings: 8,
  totalMinutes: 140,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '7 寸。奶油奶酪和黄油先化开，蛋白打发后拌进去，低一些的温度慢慢烤。',
  ingredientGroups: [
    {
      name: '蛋黄糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 6, unit: '个' },
          note: '大鸡蛋，蛋黄蛋清分开',
        },
        {
          name: '牛奶',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '黄油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '奶油奶酪',
          amount: { quantity: 160, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 50, unit: 'g' },
          note: '另有 10 克可作干湿调整',
        },
        {
          name: '糖',
          amount: { quantity: 75, unit: 'g' },
          note: '蛋白霜用，1/3 杯加 1 大勺',
        },
        {
          name: '白醋',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺，打蛋白时加',
        },
      ],
    },
  ],
  steps: [
    '奶油奶酪和黄油低热化开，拌入蛋黄、牛奶和面粉，搅到没有颗粒。面糊偏稀就补那 10 克面粉。',
    '蛋白加白醋，分次加糖，打到偏干的湿性发泡。',
    '蛋白霜分次切拌进蛋黄糊，倒进 7 寸模具。',
    '烤箱预热 160°C。入炉后降到 150°C，盖锡纸烤 1 小时，揭开再烤 20 分钟，最后烤炙 2–3 分钟上色。',
    '出炉后震一下排气，倒扣放凉再脱模。',
  ],
  tips: [
    '她把 10 克面粉标成调整量。蛋黄糊太稀，烤的时候气泡会浮上去，底部发死。',
    '盖锡纸的 1 小时不要掀盖看，温度就停在 150°C。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=HV-vaC7nDlo',
    title: '轻乳酪蛋糕 Cotton Cheese Cake',
  },
};
