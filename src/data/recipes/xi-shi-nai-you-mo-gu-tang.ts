import type { Recipe } from '../types';

/** 按杰米·奥利弗奶油蘑菇汤：蘑菇洋葱慢炒，打成泥，奶油收尾，脆蘑菇装饰。 */
export const xiShiNaiYouMoGuTang: Recipe = {
  id: "xi-shi-nai-you-mo-gu-tang",
  name: "奶油蘑菇汤",
  category: "西餐",
  servings: 6,
  totalMinutes: 45,
  activeMinutes: 30,
  difficulty: "简单",
  summary: "混合蘑菇和洋葱芹菜蒜慢炒出香，倒汤煮软后打成泥，加一点淡奶油；另烤一些蘑菇片做脆配菜。",
  ingredientGroups: [
    {
      name: "汤",
      items: [
        {
          name: "混合蘑菇",
          amount: {
            quantity: 600,
            unit: "g",
          },
          note: "切片",
        },
        {
          name: "洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
        },
        {
          name: "芹菜",
          amount: {
            quantity: 2,
            unit: "根",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
        },
        {
          name: "新鲜百里香",
          amount: {
            quantity: 4,
            unit: "枝",
          },
        },
        {
          name: "欧芹",
          amount: {
            quantity: 10,
            unit: "g",
          },
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 30,
            unit: "ml",
          },
        },
        {
          name: "鸡汤或蔬菜汤",
          amount: {
            quantity: 1500,
            unit: "ml",
          },
        },
        {
          name: "淡奶油",
          amount: {
            quantity: 75,
            unit: "ml",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "配",
      items: [
        {
          name: "恰巴塔",
          amount: {
            quantity: 6,
            unit: "片",
          },
          optional: true,
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 10,
            unit: "ml",
          },
          optional: true,
          note: "烤面包和浇面",
        },
      ],
    },
  ],
  steps: [
    "洋葱、芹菜、蒜切末，欧芹梗切碎，百里香撕叶。蘑菇擦净切片。",
    "锅里橄榄油中火，下洋葱芹菜蒜、欧芹梗、百里香和蘑菇，盖盖慢炒到软。舀出约 4 汤匙蘑菇留作装饰。",
    "倒入汤，中火煮开后转小火 15 分钟。盐胡椒调味，用搅拌机打到顺滑。",
    "倒入奶油，刚煮开就关火。烤面包，上面放留出的蘑菇，汤装碗再撒欧芹。",
  ],
  tips: [
    "蘑菇种类混着用来更香；干香菇泡发也可以加一点。",
    "想更浓可以少打一会儿，留一点颗粒。",
  ],
  source: {
    author: "杰米·奥利弗",
    url: "https://www.jamieoliver.com/recipes/soup/creamy-mushroom-soup/",
    title: "Creamy Mushroom Soup",
  },
};
