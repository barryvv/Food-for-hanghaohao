import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suanBaiCai: Recipe = {
  id: 'suan-bai-cai',
  name: '酸白菜',
  category: '凉菜',
  servings: 8,
  totalMinutes: 20160,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '简单',
  summary: '两棵大白菜，去掉外叶后约 3.5 公斤。盐是菜重的 2%，也就是 70 克。室温 10–14 天。',
  ingredientGroups: [
    {
      name: '腌菜',
      items: [
        {
          name: '大白菜',
          amount: { quantity: 3500, unit: 'g' },
          note: '2 棵，去掉外面的菜叶之后',
        },
        {
          name: '盐',
          amount: { quantity: 70, unit: 'g' },
          note: '菜重的 2%。有上次的泡菜汤可减到 1%',
        },
      ],
    },
  ],
  steps: [
    '白菜对半切开，洗净沥干。',
    '一层菜一层盐，放进罐里。70 克盐按 3.5 公斤来。',
    '压上干净的重物，让菜汁漫过菜面。',
    '室温放 10–14 天，酸了就移到阴凉处。下一次加新菜可以少放盐或不放。',
  ],
  tips: [
    '盐按重量的 2%。菜不是 3.5 公斤就按这个比例重算，不要固定抓一把。',
    '时间很长，是发酵，不是当天的凉菜。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=5oxCz8CAQ5M',
    title: '酸白菜',
  },
};
