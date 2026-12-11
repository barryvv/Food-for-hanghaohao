import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const naiXiangYueBing: Recipe = {
  id: 'nai-xiang-yue-bing',
  name: '奶香月饼',
  category: '烘焙',
  servings: 8,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十七个。皮是黄油面团，不用转化糖浆和枧水。馅是白腰豆。190°C 左右的时间她写在饼皮视频习惯里，这条只给了材料。',
  ingredientGroups: [
    {
      name: '馅',
      items: [
        {
          name: '白腰豆',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '油',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 80, unit: 'g' },
        },
      ],
    },
    {
      name: '饼皮',
      items: [
        {
          name: '无盐黄油',
          amount: { quantity: 125, unit: 'g' },
        },
        {
          name: '糖粉',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '香草精',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '奶粉',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '低筋面粉',
          amount: { quantity: 220, unit: 'g' },
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '蛋黄',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 1, unit: '大勺' },
        },
      ],
    },
  ],
  steps: [
    '白腰豆煮软，加油和糖炒成馅，放凉。',
    '黄油和糖粉打发，拌入蛋黄、香草精、蜂蜜、奶粉和低筋面粉，揉成没有筋的皮。',
    '包入馅，压模。蛋黄、1 小勺水和 1 大勺淀粉调成刷液，刷在表面。',
    '烤到花纹定型、上色，放凉回油。这条简介没有写烤箱温度。',
  ],
  tips: [
    '皮里的蛋黄和刷面的蛋黄是两个。',
    '面团不加水，筋少，花纹才清楚。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=1kejwmJ84Bk',
    title: '奶香月饼 Mooncakes',
  },
};
