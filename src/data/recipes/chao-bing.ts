import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const chaoBing: Recipe = {
  id: 'chao-bing',
  name: '炒饼',
  category: '主食',
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '四张发面小饼炒青椒和鸡肉。',
  ingredientGroups: [
    {
      name: '炒',
      items: [
        {
          name: '发面小饼',
          amount: { quantity: 4, unit: '张' },
        },
        {
          name: '青椒',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '莲花白',
          amount: { quantity: 1, unit: '块' },
          note: '一小块',
        },
        {
          name: '胡萝卜',
          amount: { quantity: 0.5, unit: '个' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '颗' },
        },
        {
          name: '蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '鸡肉',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '小勺' },
          note: '腌鸡肉',
        },
        {
          name: '淀粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '小勺' },
          note: '腌鸡肉，另加炒饼的油',
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '鸡肉用一小勺酱油、半小勺淀粉和一小勺油抓匀。',
    '青椒、白菜、胡萝卜、葱和蒜炒香，下肉和饼，蚝油调味，酱油适量。',
  ],
  tips: [
    '饼的做法在另一条烙饼视频里，这里按 4 张。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=sP0kFDH33zA',
    title: '炒饼',
  },
};
