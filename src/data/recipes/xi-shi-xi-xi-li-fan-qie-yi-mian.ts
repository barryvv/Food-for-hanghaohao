import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 西西里面：杏仁、小番茄、罗勒打成生酱拌卷曲面。 */
export const xiShiXiXiLiFanQieYiMian: Recipe = {
  id: "xi-shi-xi-xi-li-fan-qie-yi-mian",
  name: "西西里番茄杏仁意面",
  category: "西餐",
  servings: 4,
  totalMinutes: 35,
  activeMinutes: 25,
  difficulty: "简单",
  summary: "杏仁去皮，和蒜盐、佩科里诺、罗勒、薄荷、橄榄油、小番茄一起打碎。卷曲面煮好后留面汤，把生酱拌开。",
  ingredientGroups: [
    {
      name: "番茄杏仁酱",
      items: [
        {
          name: "杏仁",
          amount: {
            quantity: 70,
            unit: "g",
          },
          note: "可先烫一下去皮",
        },
        {
          name: "蒜",
          amount: {
            quantity: 4,
            unit: "瓣",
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
          name: "佩科里诺罗马诺",
          amount: {
            quantity: 90,
            unit: "g",
          },
        },
        {
          name: "新鲜罗勒",
          amount: {
            quantity: 25,
            unit: "g",
          },
          note: "约一把压实的叶子",
        },
        {
          name: "薄荷叶",
          amount: {
            quantity: 4,
            unit: "片",
          },
          optional: true,
        },
        {
          name: "特级初榨橄榄油",
          amount: {
            quantity: 120,
            unit: "ml",
          },
        },
        {
          name: "小番茄",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
      ],
    },
    {
      name: "面",
      items: [
        {
          name: "螺旋面或卷曲面",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 10,
            unit: "g",
          },
          note: "煮面水；拌酱时留一点面汤",
        },
      ],
    },
  ],
  steps: [
    "杏仁可先用热水泡 3–4 分钟搓掉皮。蒜切片，和盐一起捣成泥。",
    "料理机先放杏仁和芝士，再放罗勒、薄荷、蒜泥、橄榄油和小番茄。点动打碎，再打到自己喜欢的粗细。尝咸淡。",
    "盐水煮面到有咬劲，留一些面汤。",
    "碗里先放少量面汤，倒入面和酱，加一小撮盐拌匀。太稠就再补面汤。可再撒一点芝士。",
  ],
  tips: [
    "这是生酱，番茄要熟、要甜。",
    "蒜先捣成泥，成品不会有生蒜块。",
    "酱可以略粗，也可以打得很匀，按喜欢来。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=vMshCdGwK1g",
    title: "Pasta alla Trapanese - Sicilian Tomato Pesto Sauce",
  },
};
