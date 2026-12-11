import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiangNiuRou: Recipe = {
  id: 'jiang-niu-rou',
  name: '酱牛肉',
  category: '凉菜',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '1.4 公斤牛腱。酱油、甜面酱和豆腐乳一起卤，香料按她称过的克数。盐要自己尝。',
  ingredientGroups: [
    {
      name: '牛肉',
      items: [
        {
          name: '牛腱肉',
          amount: { quantity: 1400, unit: 'g' },
          note: '约 3 块',
        },
      ],
    },
    {
      name: '酱汁',
      items: [
        {
          name: '酱油',
          amount: { quantity: 270, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '甜面酱',
          amount: { quantity: 160, unit: 'g' },
          note: '半杯',
        },
        {
          name: '豆腐乳',
          amount: { quantity: 25, unit: 'g' },
          note: '3 块',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '她写请自己调整',
        },
      ],
    },
    {
      name: '香料',
      items: [
        {
          name: '花椒',
          amount: { quantity: 5, unit: 'g' },
          note: '1 汤勺',
        },
        {
          name: '大料',
          amount: { quantity: 3, unit: 'g' },
          note: '4 个',
        },
        {
          name: '桂皮',
          amount: { quantity: 3, unit: 'g' },
          note: '1 根',
        },
        {
          name: '草果',
          amount: { quantity: 2, unit: 'g' },
          note: '1 个',
        },
        {
          name: '香叶',
          amount: { quantity: 1, unit: 'g' },
          note: '4 片',
        },
        {
          name: '陈皮',
          amount: { quantity: 2, unit: 'g' },
          note: '1 片',
        },
        {
          name: '山楂干',
          amount: { quantity: 3, unit: 'g' },
          note: '5 个',
        },
        {
          name: '干辣椒',
          amount: { quantity: 5, unit: 'g' },
          note: '6 个',
        },
        {
          name: '生姜',
          amount: { quantity: 42, unit: 'g' },
          note: '1 块',
        },
        {
          name: '洋葱',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 个',
        },
      ],
    },
  ],
  steps: [
    '牛腱冷水下锅，煮开撇沫，捞出洗净。',
    '香料、姜和洋葱垫底，放回牛肉。加入酱油、甜面酱和豆腐乳，加热水没过肉。',
    '大火烧开后转小火，卤到用筷子能戳透。中途尝咸淡，盐只在不够的时候补。',
    '关火后在汤里泡一会儿再捞出。放凉切片，浇一点卤汁。',
  ],
  tips: [
    '酱油已经有 270 克，甜面酱又咸。盐她明确说要自己调整，不要一开始就加一勺。',
    '香料按克数抓。大料 4 个约 3 克，不要拿手随便抓一大把。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=esz2fBMGkPE',
    title: '酱牛肉 肉酥 筋软 味道香 三酱牛肉的秘诀',
  },
};
