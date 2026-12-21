import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fengLiSu: Recipe = {
  id: 'feng-li-su',
  name: '凤梨酥',
  category: '烘焙',
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 60,
  timeApproximate: true,
  difficulty: '较难',
  summary: '大约 24 个。去皮菠萝 1350 克。很酸才加 1/8 小勺小苏打。每个馅约 15 克、皮约 18 克。190°C 烤 10 分钟左右。',
  ingredientGroups: [
    {
      name: '馅',
      items: [
        {
          name: '菠萝',
          amount: { quantity: 1350, unit: 'g' },
          note: '去皮',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '只有菠萝很酸才加',
          optional: true,
        },
        {
          name: '白糖',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '红糖',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '麦芽糖',
          amount: { quantity: 100, unit: 'g' },
        },
      ],
    },
    {
      name: '酥皮',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 125, unit: 'g' },
        },
        {
          name: '糖粉',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '奶粉',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '杏仁粉',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 1, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '菠萝切碎炒软。很酸才加 1/8 小勺小苏打。加两种糖和麦芽糖，炒成馅，放凉。',
    '黄油和糖粉拌开，加入蛋黄、蜂蜜、低筋粉、奶粉、杏仁粉和泡打粉。不要加水。',
    '每个包 15 克馅、18 克皮，放进大约 3.5×5 厘米的模具。',
    '预热 190°C 烤 10 分钟左右。',
  ],
  tips: [
    '馅会剩一些，她说可以做凤梨茶，但没有另给茶的用量。',
    '皮里只用蛋黄，不用全蛋。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=KAKIYOsSSxk',
    title: '凤梨酥',
  },
};
