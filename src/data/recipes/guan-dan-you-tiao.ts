import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const guanDanYouTiao: Recipe = {
  id: 'guan-dan-you-tiao',
  name: '灌蛋油条',
  category: '面食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '家常油条，可以灌鸡蛋。',
  ingredientGroups: [
    {
      name: '面',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 5, unit: 'g' },
          note: '不满一小勺',
        },
        {
          name: '苏打粉',
          amount: { quantity: 3, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 12, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 225, unit: 'g' },
          note: '室温',
        },
      ],
    },
    {
      name: '灌蛋',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉、盐、苏打、泡打粉和水揉成团，按她的节奏醒。',
    '切条拉长下油锅。想灌蛋就把鸡蛋、葱和盐调开，炸的时候灌进去。',
  ],
  tips: [
    '鸡蛋、葱和盐她没有写具体量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=1q_I5IHdrdE',
    title: '灌蛋油条',
  },
};
