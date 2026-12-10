import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const wuDanNaiTuSi: Recipe = {
  id: 'wu-dan-nai-tu-si',
  name: '无蛋奶吐司',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '450 克吐司模。不用鸡蛋和牛奶。黄油后加。190°C 烤 35 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '高筋面粉',
          amount: { quantity: 360, unit: 'g' },
          note: '2 又 1/3 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 270, unit: 'g' },
          note: '1 杯加 1 大勺再加 1 小勺',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺，后加',
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '黄油',
          amount: { quantity: 1, unit: '适量' },
          note: '刷面，蛋液也可以',
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '除黄油外的材料混匀，醒 20 分钟。',
    '把 25 克黄油揉进去，再醒 20 分钟。然后揉约 1 分钟，发酵 1 小时。',
    '放进 450 克吐司模，再发酵约 1 小时，到八九分满。',
    '表面刷黄油或蛋液。预热 190°C 烤 35 分钟。',
  ],
  tips: [
    '黄油不要一开始就加。她的步骤是先醒两次再揉进去。',
    '刷面的黄油或蛋液没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=XYbeLXgCbQo',
    title: '简单手工面包 Easy Handmade Bread',
  },
};
