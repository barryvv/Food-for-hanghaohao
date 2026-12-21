import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congYouQuQi: Recipe = {
  id: 'cong-you-qu-qi',
  name: '葱油曲奇',
  category: '烘焙',
  servings: 8,
  totalMinutes: 40,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '三十到三十五个。有盐黄油 150 克，不必软化。185°C 烤 15 到 17 分钟。',
  ingredientGroups: [
    {
      name: '曲奇',
      items: [
        {
          name: '有盐黄油',
          amount: { quantity: 150, unit: 'g' },
          note: '室温或冷藏，2/3 杯',
        },
        {
          name: '糖粉',
          amount: { quantity: 30, unit: 'g' },
          note: '不到 1/4 杯',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '中筋面粉',
          amount: { quantity: 160, unit: 'g' },
          note: '低筋也可以，1 杯加 1 大勺',
        },
      ],
    },
  ],
  steps: [
    '黄油和糖粉拌匀，加入葱末和面粉，揉成可以挤花的面团。',
    '挤在烤盘上。',
    '预热 185°C，烤 15 到 17 分钟。',
  ],
  tips: [
    '黄油可以是冰箱里的，她两种都写了。',
    '盐在黄油里，配方没有另加盐。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=50vc67EXTwk',
    title: '葱油曲奇 Savory Butter Cookies',
  },
};
