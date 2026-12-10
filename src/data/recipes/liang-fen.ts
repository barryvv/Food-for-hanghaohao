import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const liangFen: Recipe = {
  id: 'liang-fen',
  name: '凉粉',
  category: '凉菜',
  servings: 6,
  totalMinutes: 40,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '简单',
  summary: '绿豆淀粉 135 克，两次加水一共 1250 克。碱面不到 1 克。不要用滚开的水直接冲粉。',
  ingredientGroups: [
    {
      name: '凉粉',
      items: [
        {
          name: '绿豆淀粉',
          amount: { quantity: 135, unit: 'g' },
          note: '略小于 1 杯',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '第一次，和淀粉',
        },
        {
          name: '水',
          amount: { quantity: 1000, unit: 'g' },
          note: '第二次，锅里',
        },
        {
          name: '碱面',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
      ],
    },
    {
      name: '调料',
      items: [
        {
          name: '大蒜',
          amount: { quantity: 2, unit: '瓣' },
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '香油',
          amount: { quantity: 4, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '香醋',
          amount: { quantity: 30, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 3, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯，调汁',
        },
        {
          name: '辣椒油',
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
    '淀粉用 250 克水化开，加入碱面。',
    '锅里 1000 克水烧到热但不要大开，倒入淀粉水，一边搅一边加热，到透明变稠。',
    '倒进容器放凉，切条。',
    '蒜泥、盐、香油、香醋、糖和 250 克水调成汁，加辣椒油和葱花，浇在凉粉上。',
  ],
  tips: [
    '她写淀粉和水的重量比大约是 1 比 9.3。开水直接冲，粉会结块。',
    '辣椒油和葱花没有克数。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=BStgIeNQrRk',
    title: '凉粉 透明且有韧性的凉粉做法 Mung Bean Jelly',
  },
};
