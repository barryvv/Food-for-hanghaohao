import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tuDouMianBao: Recipe = {
  id: 'tu-dou-mian-bao',
  name: '土豆面包',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '八个免揉软面包。去皮土豆 150 克。190°C 烤 17 到 20 分钟。刷面黄油没有用量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '黄皮土豆',
          amount: { quantity: 150, unit: 'g' },
          note: '去皮',
        },
        {
          name: '水',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺，蒸土豆',
        },
        {
          name: '牛奶',
          amount: { quantity: 220, unit: 'g' },
          note: '2/3 杯加 1/4 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 2, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '油',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '高筋面粉',
          amount: { quantity: 320, unit: 'g' },
          note: '2 杯加 2 大勺',
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '有盐黄油',
          amount: { quantity: 1, unit: '适量' },
          note: '刷两次',
        },
      ],
    },
  ],
  steps: [
    '土豆去皮切丁，加 30 克水，加热到能碾成泥。',
    '牛奶温热，分两次拌进土豆泥，再加酵母、鸡蛋、糖和油，最后拌入面粉。不要揉。',
    '发酵约 2 小时。分成 8 份，刷黄油，再发酵 45 分钟。进炉前再刷一次。',
    '预热 190°C 烤 17 到 20 分钟。放凉后袋子密封，先在室温放。',
  ],
  tips: [
    '她的步骤里土豆用微波炉 4 到 5 分钟，牛奶加热约 30 秒。',
    '刷面黄油没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=l5yLinsB0V0',
    title: '土豆面包 Potato Bread',
  },
};
