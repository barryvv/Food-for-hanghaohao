import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangBanQieZi: Recipe = {
  id: 'liang-ban-qie-zi',
  name: '凉拌茄子',
  category: '凉菜',
  servings: 3,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '长茄子用白醋水烫过，紫色留得住。热油泼在花椒粉和辣椒粉上。',
  ingredientGroups: [
    {
      name: '茄子',
      items: [
        {
          name: '长茄子',
          amount: { quantity: [2, 3], unit: '根' },
        },
        {
          name: '水',
          amount: { quantity: 500, unit: 'g' },
          note: '约 2 杯',
        },
        {
          name: '白醋',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺，加进烫茄子的水里',
        },
      ],
    },
    {
      name: '调味',
      items: [
        {
          name: '小葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '大蒜',
          amount: { quantity: 3, unit: '瓣' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '辣椒粉',
          amount: { quantity: 2, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '热油',
          amount: { quantity: 15, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '米醋',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '糖',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
      ],
    },
  ],
  steps: [
    '茄子去蒂，改刀。500 克水里加 30 克白醋，烧开后把茄子烫到刚软，马上捞出摊凉。',
    '葱和蒜切末，和花椒粉、辣椒粉、盐一起放在茄子上。',
    '15 克油烧热，泼在调料上，再淋 3 克米醋和 2 克糖，拌匀。',
  ],
  tips: [
    '白醋在水里，是为了护色。拌菜用的是另外 3 克米醋，不要混成一次加完。',
    '油要热，泼上去辣椒和花椒才香。油只有 15 克，不用一大碗。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=aqGJMloZWRc',
    title: '凉拌茄子 一个很好的方法  完美保留茄子的紫色',
  },
};
