import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const congYouBing: Recipe = {
  id: 'cong-you-bing',
  name: '葱油饼',
  category: '面食',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六个饼。半烫面，油酥里有葱、五香粉和少量面粉。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '两杯半多一些',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 83, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 167, unit: 'g' },
          note: '2/3 杯',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '葱',
          amount: { quantity: 2, unit: '根' },
        },
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '面粉',
          amount: { quantity: 20, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '油',
          amount: { quantity: 30, unit: 'g' },
          note: '约 2.5 大勺',
        },
      ],
    },
  ],
  steps: [
    '面粉加盐，先用开水烫开，再加室温水和 12 克油，揉匀醒一会儿。',
    '葱切末，和五香粉、4 克盐、20 克面粉、30 克油拌成油酥。',
    '面团分成 6 份，擀开，抹上油酥，卷起盘成饼，再擀开。',
    '平底锅中火，两面烙到层次打开、表面焦黄。',
  ],
  tips: [
    '油酥里的面粉只有 20 克，是用来把油挂住的，不是再和一盆面。',
    '开水和室温水要分开倒。一次倒凉水，饼不会这么软。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=zetjQjqwpdc',
    title: '葱油饼 独特整形手法不留死角  饼身柔软 层次丰富  Scallion Pancakes',
  },
};
