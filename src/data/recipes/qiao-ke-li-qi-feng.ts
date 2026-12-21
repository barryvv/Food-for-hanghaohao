import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qiaoKeLiQiFeng: Recipe = {
  id: 'qiao-ke-li-qi-feng',
  name: '巧克力戚风蛋糕',
  category: '烘焙',
  servings: 8,
  totalMinutes: 120,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '较难',
  summary: '原味戚风把大约三成面粉换成可可粉，牛奶加到 120 克。150°C 盖锡纸烤 1 小时。',
  ingredientGroups: [
    {
      name: '蛋糕',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 5, unit: '个' },
          note: '超大鸡蛋；若用大鸡蛋则 6 个',
        },
        {
          name: '油',
          amount: { quantity: 75, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 70, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '可可粉',
          amount: { quantity: 30, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '牛奶',
          amount: { quantity: 120, unit: 'g' },
          note: '1/2 杯',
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
    '蛋黄加油、牛奶、面粉和可可粉搅匀。可可容易结块，要搅到没有颗粒。',
    '蛋白加白醋和糖，打到中性发泡。',
    '拌匀倒进 7 寸高模，或 8 寸稍矮的模。',
    '烤箱先预热到 160°C。入炉后盖锡纸，降到 150°C 烤 1 小时，揭盖再烤 20 分钟。倒扣放凉。',
  ],
  tips: [
    '可可比面粉吸水，所以牛奶比原味戚风多。蛋黄糊的稀稠要和原味那份接近。',
    '5 个超大鸡蛋和 6 个大鸡蛋二选一。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=UufMjnYZcI8',
    title: '巧克力戚风蛋糕 Chocolate Chiffon Cake',
  },
};
