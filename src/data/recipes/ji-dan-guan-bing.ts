import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiDanGuanBing: Recipe = {
  id: 'ji-dan-guan-bing',
  name: '鸡蛋灌饼',
  category: '面食',
  servings: 3,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六个饼。面团隔夜醒。鸡蛋、葱花和盐她只写了名字，没有用量。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '室温水',
          amount: { quantity: 150, unit: 'g' },
        },
        {
          name: '酵母',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '面粉',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
    {
      name: '灌入',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '适量' },
          note: '简介没写个数',
        },
        {
          name: '葱花',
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
    '面粉、水、酵母和 1 大勺油揉成团，冷藏隔夜。',
    '2 大勺面粉和 1 大勺油拌成油酥。面团擀开，抹上油酥，卷起再擀成饼。',
    '平底锅烙到定型，在饼上划口，灌入打散的蛋液、葱花和盐，再烙到蛋熟。',
  ],
  tips: [
    '酵母只有 1/8 小勺，是小发面，不是发成馒头。',
    '鸡蛋和盐没有数。面和油酥的量是齐的。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=YVDFbWR_h5A',
    title: '鸡蛋灌饼',
  },
};
