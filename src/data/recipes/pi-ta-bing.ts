import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const piTaBing: Recipe = {
  id: 'pi-ta-bing',
  name: '皮塔饼',
  category: '主食',
  servings: 6,
  totalMinutes: 120,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六张口袋饼。烤箱会脆一点，铁锅烙出来是软的，都可以夹菜。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 360, unit: 'g' },
          note: '比 2.5 杯少一点',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '温水',
          amount: { quantity: 250, unit: 'g' },
          note: '约 35°C，1 杯',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '橄榄油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
      ],
    },
  ],
  steps: [
    '酵母化进温水，加面粉、盐和橄榄油揉匀，发酵到两倍大。',
    '分成 6 份，擀成厚饼，再醒一会儿。',
    '很热的烤箱或干锅烙。饼会鼓成球。出炉后放在布里闷软，或者就着脆皮吃。',
  ],
  tips: [
    '水是 250 克，面要软，口袋才鼓得起来。',
    '她说烤箱版本偏脆，铁锅版本更适合夹肉。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_zVEKAtqfvk',
    title: '皮塔饼 Pita Bread 饼大如球 做法有趣 进来瞧瞧吧',
  },
};
