import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const danGaoJuan: Recipe = {
  id: 'dan-gao-juan',
  name: '蛋糕卷',
  category: '烘焙',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '较难',
  summary: '烤盘大约 11.5×13 寸。蛋糕体和奶油糖是分开的，160°C 烤 30 分钟。',
  ingredientGroups: [
    {
      name: '蛋糕',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 5, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 70, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '牛奶',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 90, unit: 'g' },
          note: '半杯加 2 大勺',
        },
        {
          name: '白醋',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 55, unit: 'g' },
          note: '1/4 杯',
        },
      ],
    },
    {
      name: '奶油',
      items: [
        {
          name: '重奶油',
          amount: { quantity: 180, unit: 'g' },
          note: '3/4 杯',
        },
        {
          name: '糖',
          amount: { quantity: 35, unit: 'g' },
          note: '3 大勺',
        },
      ],
    },
  ],
  steps: [
    '蛋黄加油、牛奶、面粉搅匀。蛋白加白醋和 55 克糖，打到能立住弯钩。',
    '拌匀后倒进铺了纸的烤盘，刮平。160°C 烤 30 分钟。',
    '出炉后趁温热连纸卷一下再展开，放凉。',
    '重奶油加 35 克糖打到抹得开。涂在蛋糕上，卷紧，冷藏定型。',
  ],
  tips: [
    '她说烤盘一边至少要有 11 寸才能卷。换尺寸要按面积改配方，不要照原克数硬倒。',
    '蛋糕用的 55 克糖和奶油用的 35 克糖是两份，不要合成一次打进蛋白。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=c-hNWudWc2s',
    title: '蛋糕卷 / 瑞士卷 Swiss Roll Cake 技巧分享 不开裂 不掉皮',
  },
};
