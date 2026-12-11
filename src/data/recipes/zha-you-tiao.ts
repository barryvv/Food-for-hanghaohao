import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaYouTiao: Recipe = {
  id: 'zha-you-tiao',
  name: '炸油条',
  category: '面食',
  servings: 4,
  totalMinutes: 80,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '家常油条。凉牛奶和在面里，泡打粉配小苏打，下热油后才会膨起来。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 350, unit: 'g' },
          note: '约 2 又 1/4 杯',
        },
        {
          name: '凉牛奶',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '泡打粉',
          amount: { quantity: 10, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '小苏打',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 茶勺',
        },
        {
          name: '盐',
          amount: { quantity: 6, unit: 'g' },
          note: '1 茶勺',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 汤勺，和进面里',
        },
        {
          name: '炸油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '泡打粉、小苏打和盐先化进凉牛奶，再拌进那勺油。',
    '倒入面粉揉匀，盖上醒到面团凉、能拉开。不要醒在暖和的地方。',
    '擀薄，切成条，两根叠在一起轻轻压一下，再拉长。',
    '油热后下锅，炸到鼓起、两面金黄，捞出沥油。',
  ],
  tips: [
    '牛奶一定要凉。热液体会提前把泡打粉和小苏打的气放掉。',
    '面粉就用 350 克，牛奶 250 克。面太干，油条拉不开。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uRc3F6uwR3E',
    title: '炸油条 千锤百炼的配方 最适合家庭制作',
  },
};
