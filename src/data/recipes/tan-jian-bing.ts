import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const tanJianBing: Recipe = {
  id: 'tan-jian-bing',
  name: '摊煎饼',
  category: '面食',
  servings: 4,
  totalMinutes: 40,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '简单',
  summary: '软煎饼。面粉一杯半，水要分两次加。蒜蘸水她只列了材料，没有用量。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 1.5, unit: '杯' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '茶勺' },
        },
        {
          name: '水',
          amount: { quantity: 2, unit: '杯' },
          note: '第一次',
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '杯' },
          note: '第二次',
        },
        {
          name: '韭菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
    {
      name: '蒜蘸水',
      items: [
        {
          name: '香菜',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '葱花',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '蒜泥',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '辣椒面',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '熟芝麻',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '热油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '酱油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '水',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '面粉和盐先用 2 杯水和开，再加 1 杯水，调成能摊开的稀糊。',
    '平底锅薄薄刷油，倒入一勺糊，转一圈摊薄。表面撒韭菜和芝麻。',
    '两面烙到刚熟、还软。蒜蘸水的材料她没有写用量，按自己的碗调。',
  ],
  tips: [
    '水是两次加的，一共 3 杯，不要一次倒完。',
    '蘸水没有克数，不要照别的菜的醋和酱油去填。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=_LMetZuXoeI',
    title: '摊煎饼 柔软而有韧性 卷菜也不会破',
  },
};
