import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qiFengDanGao: Recipe = {
  id: 'qi-feng-dan-gao',
  name: '戚风蛋糕',
  category: '烘焙',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '较难',
  summary: '7 寸中空模。蛋白打到中性发泡，先盖锡纸烤，再揭盖降温。',
  ingredientGroups: [
    {
      name: '蛋糕糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 5, unit: '个' },
          note: '蛋黄蛋清分开',
        },
        {
          name: '油',
          amount: { quantity: 75, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 100, unit: 'g' },
          note: '2/3 杯',
        },
        {
          name: '牛奶',
          amount: { quantity: 75, unit: 'g' },
          note: '1/4 杯加 1 大勺',
        },
        {
          name: '白醋',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 75, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
      ],
    },
  ],
  steps: [
    '蛋黄加油、牛奶和面粉搅匀。蛋白加白醋和糖，打到偏干一点的湿性发泡。',
    '蛋白霜分次拌进蛋黄糊，倒进 7 寸中空模，震出大气泡。',
    '盖锡纸，放进预热到 165°C 的烤箱烤 20 分钟。',
    '揭掉锡纸，降到 155°C 再烤 20 分钟。倒扣完全凉透再脱模。',
  ],
  tips: [
    '她声明这个对比实验只针对这一份配方。换别的比例，时间不能照搬。',
    '蛋白不要打到发干起渣。她写的是 medium peaks，也就是中性发泡。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=nYQ5uc6plCs',
    title: '戚风蛋糕 Chiffon Cake',
  },
};
