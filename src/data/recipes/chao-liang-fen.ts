import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const chaoLiangFen: Recipe = {
  id: 'chao-liang-fen',
  name: '炒凉粉',
  category: '家常菜',
  servings: 2,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '凉粉能做两大盘。配菜她按一半凉粉写，这里乘成整锅，所以胡萝卜等是简介的两倍。',
  ingredientGroups: [
    {
      name: '凉粉',
      items: [
        {
          name: '绿豆淀粉',
          amount: { quantity: 135, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '冷水',
          amount: { quantity: 250, unit: 'g' },
          note: '第一次',
        },
        {
          name: '热水',
          amount: { quantity: 1250, unit: 'g' },
          note: '第二次，5 杯',
        },
      ],
    },
    {
      name: '炒',
      items: [
        {
          name: '胡萝卜',
          amount: { quantity: 100, unit: 'g' },
          note: '简介是一半凉粉用 50 克',
        },
        {
          name: '蒜苗',
          amount: { quantity: 100, unit: 'g' },
          note: '简介是 2 根、50 克，这里按整锅',
        },
        {
          name: '大蒜',
          amount: { quantity: 20, unit: 'g' },
          note: '简介是 3 瓣、10 克',
        },
        {
          name: '油',
          amount: { quantity: 40, unit: 'g' },
          note: '简介是 20 克',
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '简介是 0.5 克',
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '简介是 0.5 克',
        },
        {
          name: '生抽',
          amount: { quantity: 20, unit: 'g' },
          note: '简介是 10 克',
        },
        {
          name: '老抽',
          amount: { quantity: 24, unit: 'g' },
          note: '简介是 12 克',
        },
        {
          name: '熟米饭',
          amount: { quantity: 60, unit: 'g' },
          note: '简介是 30 克',
        },
      ],
    },
  ],
  steps: [
    '淀粉用 250 克冷水化开，冲进 1250 克热水里，搅到透明，放凉切条。',
    '配菜切好。油炒蒜和蒜苗、胡萝卜。',
    '下全部凉粉，加五香粉、花椒粉、生抽、老抽，撒熟米饭，炒散。',
  ],
  tips: [
    '配菜按她写的「一半凉粉」乘了二，好和整锅凉粉对齐。',
    '淀粉和水她写体积比大约 1 比 6。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=W2Da1cEGud4',
    title: '炒凉粉',
  },
};
