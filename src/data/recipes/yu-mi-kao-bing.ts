import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const yuMiKaoBing: Recipe = {
  id: 'yu-mi-kao-bing',
  name: '玉米烤饼',
  category: '烘焙',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '粗玉米粉 90 克，新鲜玉米粒 250 克。酵母发酵大约两小时，比直接用泡打粉更松。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '玉米粉',
          amount: { quantity: 90, unit: 'g' },
          note: '粗的，1/2 杯',
        },
        {
          name: '糖',
          amount: { quantity: 25, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
          note: '约 110 克',
        },
        {
          name: '水',
          amount: { quantity: 185, unit: 'g' },
          note: '3/4 杯',
        },
        {
          name: '油',
          amount: { quantity: 50, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '玉米粒',
          amount: { quantity: 250, unit: 'g' },
          note: '约两个玉米棒',
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉、玉米粉、糖、鸡蛋、油拌匀，再拌入玉米粒。',
    '发酵约 2 小时。',
    '倒进模具烤到熟。这条简介没有写烤箱温度。',
  ],
  tips: [
    '她说可以用泡打粉代替酵母，但没给泡打粉的克数，所以菜谱按酵母。',
    '玉米粒的水分重，要靠面筋撑住。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=oVEZF2FI5WQ',
    title: '玉米饼 Cornbread',
  },
};
