import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const chunBing: Recipe = {
  id: 'chun-bing',
  name: '春饼',
  category: '面食',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '简单',
  summary: '薄春饼。她给的是杯量：面粉两杯又三分之一，开水一杯。烙的时候用淀粉和油防粘。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 2.33, unit: '杯' },
          note: '2 又 1/3 杯',
        },
        {
          name: '开水',
          amount: { quantity: 1, unit: '杯' },
        },
      ],
    },
    {
      name: '烙饼',
      items: [
        {
          name: '淀粉',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '开水冲进面粉，用筷子搅成絮，稍凉后揉成团，盖上醒到能擀。',
    '分成小剂，擀薄。两张饼之间薄薄扑一点淀粉、抹一点油，叠在一起擀开。',
    '干锅或少油，两面烙到起泡、刚上色。出锅后把两张揭开。',
  ],
  tips: [
    '简介里没有换成克。就按 2 又 1/3 杯面粉、1 杯开水，不要自己改成别的比例。',
    '淀粉和油她只写了用来防粘，没有用量。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=v0Oiuuvd0w4',
    title: '春饼  薄如蝉翼 软如绢帛 3分钟教会你',
  },
};
