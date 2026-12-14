import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiXiangCaoYangPai: Recipe = {
  id: 'xi-shi-xiang-cao-yang-pai',
  name: '香草烤羊排',
  category: '西餐',
  servings: 2,
  totalMinutes: 35,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '中等',
  summary: '羊排先煎上色，再抹蒜香草黄油进烤箱。配一点薄荷或柠檬，膻味会变成香味。',
  ingredientGroups: [
    {
      name: '羊排',
      items: [
        {
          name: '羊排',
          amount: {
            quantity: 6,
            unit: '块',
          },
          approx: {
            quantity: 450,
            unit: 'g',
          },
        },
        {
          name: '盐',
          amount: {
            quantity: 4,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 2,
            unit: 'g',
          },
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 15,
            unit: 'ml',
          },
        },
      ],
    },
    {
      name: '香草黄油',
      items: [
        {
          name: '黄油',
          amount: {
            quantity: 30,
            unit: 'g',
          },
          note: '软化',
        },
        {
          name: '大蒜',
          amount: {
            quantity: 2,
            unit: '瓣',
          },
          note: '剁末',
        },
        {
          name: '迷迭香',
          amount: {
            quantity: 2,
            unit: '枝',
          },
          note: '切碎',
        },
        {
          name: '柠檬皮屑',
          amount: {
            quantity: 1,
            unit: 'g',
          },
          optional: true,
        },
      ],
    },
  ],
  steps: ['烤箱预热 200°C。羊排抹盐胡椒，室温放 10 分钟。', '热锅倒橄榄油，羊排两面各煎 1–2 分钟上色。', '软黄油和蒜、迷迭香、柠檬皮拌匀，抹在羊排上。', '进烤箱 6–8 分钟，中心粉红即可。出炉歇 3 分钟再上。'],
  tips: ['一块一块煎，锅别挤太满。', '喜欢全熟就多烤 2–3 分钟，但容易柴。', '配烤时蔬或土豆泥都很合适。'],
};
