import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const panSiBing: Recipe = {
  id: 'pan-si-bing',
  name: '盘丝饼',
  category: '面食',
  servings: 6,
  totalMinutes: 100,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '六个中等饼。面团带极少酵母，油酥比普通葱油饼更稀，用来拉出细丝。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '两杯半多一点',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 62, unit: 'g' },
          note: '1/4 杯',
        },
        {
          name: '油',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '室温水',
          amount: { quantity: 178, unit: 'g' },
          note: '2/3 杯加 2 小勺',
        },
        {
          name: '酵母',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
      ],
    },
    {
      name: '油酥',
      items: [
        {
          name: '五香粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '面粉',
          amount: { quantity: 50, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '油',
          amount: { quantity: 70, unit: 'g' },
          note: '1/3 杯',
        },
      ],
    },
  ],
  steps: [
    '面粉用开水烫一下，加入油、室温水、盐和很少的酵母，揉匀醒开。',
    '五香粉、盐、50 克面粉和 70 克油调成稀油酥。',
    '面团擀薄，刷油酥，切成细条，再卷成饼。',
    '平底锅烙到丝松开、两面焦黄。',
  ],
  tips: [
    '酵母不到 1 克，只是让饼稍松，不是发成馒头。',
    '这版油酥没有葱。葱油味来自五香粉和热油。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=uIy2Aw35D-4',
    title: '葱油饼 吃腻了换个新吃法吧  盘丝饼',
  },
};
