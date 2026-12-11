import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const shouGanRouSaoMian: Recipe = {
  id: 'shou-gan-rou-sao-mian',
  name: '手擀肉臊面',
  category: '面食',
  servings: 3,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两三个人的干面条。水面只有面粉的 44%，擀的时候不用干面粉扑，面条才光。',
  ingredientGroups: [
    {
      name: '面条',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 250, unit: 'g' },
          note: '约 1 又 2/3 杯',
        },
        {
          name: '水',
          amount: { quantity: 110, unit: 'g' },
          note: '1/3 杯加 2 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '碱面',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '没有碱面时，用热水化开小苏打，水凉后再和面',
        },
      ],
    },
    {
      name: '肉臊',
      items: [
        {
          name: '鸡腿肉',
          amount: { quantity: 300, unit: 'g' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '生抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '老抽',
          amount: { quantity: 10, unit: 'g' },
          note: '2 小勺',
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '辣酱',
          amount: { quantity: 15, unit: 'g' },
        },
        {
          name: '热水',
          amount: { quantity: 60, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '汤碗',
      items: [
        {
          name: '生抽',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '盐和碱面化进 110 克水里，倒进面粉。面团很干，先压再揉，盖上醒到能擀。',
    '不用干面粉扑，把面片擀薄，切成条。',
    '鸡腿肉切小。锅里炒香姜泥和辣酱，加两勺生抽、两勺老抽、五香粉、胡椒和 60 克热水，收到肉熟、汁浓，撒葱花。',
    '面条煮熟捞进碗里。碗底的生抽、香醋、香油和葱花她没有写死用量，按自己的碗来。浇上肉臊。',
  ],
  tips: [
    '水只有面粉的 44%。手感会像干面团，醒一醒再擀，不要偷偷加很多水。',
    '汤碗里的调料简介没有给克数，所以这里标成适量，不要照肉臊的克数去倒。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=N0oqXwMjhDs',
    title: '手擀肉臊面 Handmade Noodles',
  },
};
