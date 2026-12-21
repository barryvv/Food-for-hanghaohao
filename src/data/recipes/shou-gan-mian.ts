import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouGanMian: Recipe = {
  id: 'shou-gan-mian',
  name: '手擀面',
  category: '面食',
  servings: 2,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '岐山臊子面用的碱面条。一杯半面粉、半杯水。做普通面条时碱面改成 1/4 小勺，或者不放。',
  ingredientGroups: [
    {
      name: '面条',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 1.5, unit: '杯' },
        },
        {
          name: '水',
          amount: { quantity: 0.5, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '碱面',
          amount: { quantity: 1, unit: '小勺' },
          note: '普通面条改成 1/4 小勺，或不放',
        },
        {
          name: '淀粉',
          amount: { quantity: 1, unit: '适量' },
          note: '防粘',
        },
      ],
    },
  ],
  steps: [
    '盐和碱面化进半杯水，和一杯半面粉揉成团。盖上醒到能擀。',
    '擀薄，扑一点淀粉，切成细条。',
    '水开后下锅，煮到浮起、还有咬劲。',
  ],
  tips: [
    '这一茶勺碱面是岐山面的量，颜色会黄，碱味重。',
    '没有克数。杯和勺不要自己换成克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=JLMVliKYshs',
    title: '手擀面',
  },
};
