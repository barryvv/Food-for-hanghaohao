import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const guanTangBao: Recipe = {
  id: 'guan-tang-bao',
  name: '灌汤包子',
  category: '面食',
  servings: 6,
  totalMinutes: 240,
  activeMinutes: 90,
  timeApproximate: true,
  difficulty: '较难',
  summary: '大约 36 个小笼。汤冻来自牛筋汤，皮是 70°C 的烫面。蘸料她没有写死分量。',
  ingredientGroups: [
    {
      name: '牛筋汤',
      items: [
        {
          name: '牛筋',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '葱白',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '生姜',
          amount: { quantity: 1, unit: '块' },
        },
        {
          name: '香叶',
          amount: { quantity: 3, unit: '片' },
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '盐',
          amount: { quantity: 4, unit: 'g' },
          note: '1/2 小勺',
        },
      ],
    },
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '两杯半多一些',
        },
        {
          name: '热水',
          amount: { quantity: 250, unit: 'g' },
          note: '约 70°C，1 杯',
        },
      ],
    },
    {
      name: '馅料',
      items: [
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯，用来煮香料',
        },
        {
          name: '花椒',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '小茴香',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '八角',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '大葱葱白',
          amount: { quantity: 200, unit: 'g' },
          note: '约 3 根',
        },
        {
          name: '盐',
          amount: { quantity: 6, unit: 'g' },
          note: '3/4 小勺',
        },
        {
          name: '牛肉碎',
          amount: { quantity: 500, unit: 'g' },
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          note: '1/2 小勺',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '蛋白',
          amount: { quantity: 1, unit: '个' },
        },
        {
          name: '牛筋汤',
          amount: { quantity: 500, unit: 'g' },
          note: '滤好的汤，放凉后拌馅',
        },
      ],
    },
    {
      name: '蘸水',
      items: [
        {
          name: '酱油',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '醋',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '糖',
          amount: { quantity: 1, unit: '适量' },
          note: '一点点',
        },
        {
          name: '油泼辣子',
          amount: { quantity: 1, unit: '适量' },
        },
        {
          name: '香油',
          amount: { quantity: 1, unit: '适量' },
        },
      ],
    },
  ],
  steps: [
    '牛筋加葱白、姜和香料，加水煮到能滤出鲜汤。盐按 4 克放。汤放凉，后面馅里要用 500 克。煮汤的水量她没写死，以最后能取出这些汤为准。',
    '面粉用约 70°C 的 250 克水烫开，揉匀，盖上醒到能包。',
    '250 克水加花椒、小茴香和八角煮出味，挑出香料放凉。牛肉碎加这碗水、葱白、盐、花椒粉、白胡椒、蛋白和 500 克牛筋汤，顺着一个方向搅上劲。汤要凉，肉馅才抱得住。',
    '面团分成约 36 份，擀皮，包入馅，收口留一点褶。',
    '凉水上锅或蒸锅水开后放入，蒸到皮亮、轻轻摇能感到里面有汤。',
    '蘸水用酱油、醋、一点点糖、油泼辣子和香油调，分量按自己的口味。',
  ],
  tips: [
    '烫面水温她写的是 160°F，也就是大约 70°C。开水直接浇，皮会发黏。',
    '白胡椒不到 1 克，按 1/4 小勺。多了会盖过牛筋汤。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=OMeWvORraxk',
    title: '灌汤包子 Soup Dumplings 详细图解教你包包子',
  },
};
