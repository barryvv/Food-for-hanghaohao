import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const hongDouBing: Recipe = {
  id: 'hong-dou-bing',
  name: '红豆饼',
  category: '面食',
  servings: 5,
  totalMinutes: 150,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '九个饼。面团和牛奶吐司同一路：开水烫面，再补室温水。馅是 450 克红豆沙。',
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
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 83, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '室温水',
          amount: { quantity: 125, unit: 'g' },
          note: '1/2 杯。空气潮湿可少 15–30 克',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '红豆沙',
          amount: { quantity: 450, unit: 'g' },
        },
      ],
    },
  ],
  steps: [
    '开水先和一部分面粉拌开，再加入室温水、酵母、糖、盐、鸡蛋和油，揉匀发酵。',
    '分成 9 份，包入红豆沙，收口捏严。',
    '醒到膨大，烤或烙到皮熟、上色。她这条简介没有写烤箱温度。',
  ],
  tips: [
    '潮湿的地方室温水少 15 到 30 克，面团才不会软塌。',
    '红豆沙可以用她另一条红豆沙的配方，这里直接用 450 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=See5pQpQhzQ',
    title: '红豆饼 Red Bean Paste Bread',
  },
};
