import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const fengMiXiaoMianBao: Recipe = {
  id: 'feng-mi-xiao-mian-bao',
  name: '蜂蜜小面包',
  category: '烘焙',
  servings: 6,
  totalMinutes: 150,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary: '十二三个。水可以是 280 到 320 克，320 克大约是面粉的 80%。190°C 烤 25 分钟。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '水',
          amount: { quantity: [280, 320], unit: 'g' },
          note: '320 克太湿就减 20–40 克',
        },
        {
          name: '酵母',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '高筋面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '蜂蜜',
          amount: { quantity: 30, unit: 'g' },
          note: '或更多',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '无盐黄油',
          amount: { quantity: 60, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '酵母化进水，和面粉、蜂蜜、盐揉匀，再揉进黄油。水面高，会粘。',
    '发酵到变大，分成 12 到 13 个，再醒到膨大。',
    '预热 190°C 烤 25 分钟。',
  ],
  tips: [
    '蜂蜜她写 30 克或更多，30 克是写明的下限。',
    '不要为了好揉就把水减到普通面包那么少。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_UbDhNDraVQ',
    title: '超软蜂蜜面包 Soft Dinner Rolls',
  },
};
