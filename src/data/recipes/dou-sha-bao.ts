import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const douShaBao: Recipe = {
  id: 'dou-sha-bao',
  name: '豆沙包',
  category: '面食',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '七个包子。烫面加一点室温水和半小勺酵母，馅是 250 克豆沙。她说不用使劲揉出筋。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '开水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 85, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '豆沙',
          amount: { quantity: 250, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '开水烫面，再加室温水和酵母，拌匀就停。只要没有干粉，不必揉出筋。',
    '分成 7 份，包入豆沙，收口。',
    '放在温热的地方发酵到膨大。',
    '凉水上锅，水开后中火蒸熟，关火再焖几分钟。',
  ],
  tips: [
    '这是免揉的一次发酵。豆沙可以用她的红豆沙，这里是 250 克成品。',
    '开水 60 克、室温水 85 克，不要合成一盆温水。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=C1desj-fb54',
    title: '豆沙包 Bean Paste Buns',
  },
};
