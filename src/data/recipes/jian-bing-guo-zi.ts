import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jianBingGuoZi: Recipe = {
  id: 'jian-bing-guo-zi',
  name: '煎饼果子',
  category: '主食',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '八张。面糊是面粉和绿豆粉各一杯，果子用一包馄饨皮来炸。鸡蛋个数她没写。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '面粉',
          amount: { quantity: 1, unit: '杯' },
        },
        {
          name: '绿豆粉',
          amount: { quantity: 1, unit: '杯' },
          note: '是绿豆粉，不是绿豆淀粉',
        },
        {
          name: '水',
          amount: { quantity: 1.75, unit: '杯' },
          note: '1 又 3/4 杯',
        },
      ],
    },
    {
      name: '果子和酱',
      items: [
        {
          name: '馄饨皮',
          amount: { quantity: 1, unit: '包' },
        },
        {
          name: '豆腐乳',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '甜面酱',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '豆瓣酱',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '水',
          amount: { quantity: 2, unit: '大勺' },
          note: '调酱',
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '香菜',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '适量' },
          note: '简介只写了鸡蛋，没有个数',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉和绿豆粉用 1 又 3/4 杯水和成稀糊，醒一会儿。',
    '馄饨皮切条，炸到酥，就是果子。',
    '豆腐乳、甜面酱、豆瓣酱和 2 大勺水调成酱。',
    '平锅摊一张饼，打入鸡蛋摊开，涂酱，撒葱和香菜，卷进果子。',
  ],
  tips: [
    '绿豆粉不是绿豆淀粉。她说超市没有可以去印度店找。',
    '鸡蛋没有写几个，摊的时候按饼来打。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uzN3J9sd4GY',
    title: '煎饼果子',
  },
};
