import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yinDuBaoBing: Recipe = {
  id: 'yin-du-bao-bing',
  name: '印度薄饼',
  category: '主食',
  servings: 5,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十张。杜兰面粉 380 克，没有就用全麦粉。开水 310 克，室温水 45 克。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '杜兰面粉',
          amount: { quantity: 380, unit: 'g' },
          note: '2 又 3/4 杯，可用全麦粉代替',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 310, unit: 'g' },
          note: '1.5 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 45, unit: 'g' },
          note: '3 大勺',
        },
      ],
    },
  ],
  steps: [
    '开水烫面粉和盐，再加 45 克室温水，揉匀，醒一会儿。',
    '分成 10 份，擀薄。',
    '干锅烙到两面熟、还软。',
  ],
  tips: [
    '两段水不要一次倒完。',
    '这是 roti，不是她那条蒜香烤饼。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=RVr0Do14_JA',
    title: '印度薄饼 Super Soft roti',
  },
};
