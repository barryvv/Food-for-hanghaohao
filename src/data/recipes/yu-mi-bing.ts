import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yuMiBing: Recipe = {
  id: 'yu-mi-bing',
  name: '玉米饼',
  category: '主食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '七八个小饼。玉米粉 80 克加在发面里，烙了就吃，也可以冷藏后再烙。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '室温水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
          note: '2 杯',
        },
        {
          name: '玉米粉',
          amount: { quantity: 80, unit: 'g' },
          note: '半杯加 1 大勺',
        },
      ],
    },
  ],
  steps: [
    '酵母和糖化进水，加入油、面粉和玉米粉，揉匀。',
    '发酵到松软，分成 7 到 8 份，擀成小饼。',
    '干锅或少油，两面烙熟。',
  ],
  tips: [
    '玉米粉是 80 克，不是玉米淀粉。',
    '英文简介写成 7 到 9 个，中文是 7 到 8 个。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=IUlJk8rgolE',
    title: '玉米饼 Corn Flatbread',
  },
};
