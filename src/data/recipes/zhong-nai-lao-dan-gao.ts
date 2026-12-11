import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhongNaiLaoDanGao: Recipe = {
  id: 'zhong-nai-lao-dan-gao',
  name: '重奶酪蛋糕',
  category: '烘焙',
  servings: 8,
  totalMinutes: 150,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '6 寸。自制奶油奶酪用 375 克；买来的就用 300 克再加 75 克酸奶油。175°C 水浴 25 分钟，再 150°C 烤 45 分钟。',
  ingredientGroups: [
    {
      name: '底',
      items: [
        {
          name: '全麦饼干',
          amount: { quantity: 60, unit: 'g' },
        },
        {
          name: '黄油',
          amount: { quantity: 25, unit: 'g' },
          note: '融化',
        },
      ],
    },
    {
      name: '奶酪糊',
      items: [
        {
          name: '奶油奶酪',
          amount: { quantity: 375, unit: 'g' },
          note: '若是买来的，改成 300 克，另加 75 克酸奶油',
        },
        {
          name: '白糖',
          amount: { quantity: 100, unit: 'g' },
          note: '1/2 杯',
        },
        {
          name: '香草精',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '重奶油',
          amount: { quantity: 100, unit: 'g' },
          note: '1/3 杯加 1 大勺',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '饼干和 25 克黄油压成底，175°C 烤 5 分钟，放凉。',
    '奶油奶酪回温，和糖、香草精拌匀，再加鸡蛋、奶油和淀粉。',
    '倒进 6 寸模，水浴。175°C 烤 25 分钟，降到 150°C 再烤 45 分钟。',
    '关火留在炉里 1 小时，再放到室温。',
  ],
  tips: [
    '她说这款没有打发蛋白，少了最难控制的气泡。',
    '装饰用的果冻没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=Vjlr4SgE_DM',
    title: '奶酪蛋糕 Cheesecake',
  },
};
