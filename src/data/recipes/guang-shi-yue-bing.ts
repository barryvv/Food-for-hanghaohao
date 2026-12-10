import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const guangShiYueBing: Recipe = {
  id: 'guang-shi-yue-bing',
  name: '广式月饼',
  category: '烘焙',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '较难',
  summary: '十六个小月饼。转化糖浆、油和枧水调皮，馅是白莲蓉加咸蛋黄。糖浆做法在她另一条视频里。',
  ingredientGroups: [
    {
      name: '饼皮',
      items: [
        {
          name: '转化糖浆',
          amount: { quantity: 75, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 30, unit: 'g' },
        },
        {
          name: '枧水',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺。可用 1/4 小勺碱面加 2 小勺水代替',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '低筋面粉',
          amount: { quantity: 150, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '咸鸭蛋',
          amount: { quantity: 12, unit: '个' },
          note: '生蛋黄，煮熟再用',
        },
        {
          name: '白莲蓉',
          amount: { quantity: 450, unit: 'g' },
          note: '1 包',
        },
      ],
    },
  ],
  steps: [
    '糖浆、油、枧水和盐拌匀，筛入低筋面粉，揉成皮，盖上醒一会儿。',
    '咸蛋黄蒸熟。莲蓉分成小份，包进蛋黄。',
    '皮包馅，压进模具，脱模摆盘。',
    '预热 205°C 烤 5 分钟，刷蛋液。降到 165°C 烤 5 分钟，再刷一次。165°C 再烤 5–10 分钟上色。放凉回油。',
  ],
  tips: [
    '转化糖浆这 75 克来自她前一条糖浆视频，这里不另写糖浆配方。',
    '枧水可以用碱水代替：1/4 小勺碱面用 2 小勺水化开。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=rtL8TVynNyg',
    title: '广式月饼 Mooncake',
  },
};
