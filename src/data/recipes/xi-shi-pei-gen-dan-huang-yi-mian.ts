import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 培根蛋黄意面：不加奶油，用蛋、芝士和面汤乳化。 */
export const xiShiPeiGenDanHuangYiMian: Recipe = {
  id: "xi-shi-pei-gen-dan-huang-yi-mian",
  name: "培根蛋黄意面",
  category: "西餐",
  servings: 2,
  totalMinutes: 25,
  activeMinutes: 20,
  difficulty: "中等",
  summary: "意式培根或风干猪颊肉小火煸香，和大量黑胡椒一起。煮好的意面拌进去，再淋蛋黄芝士糊，靠余温和面汤收成酱。",
  ingredientGroups: [
    {
      name: "面",
      items: [
        {
          name: "意大利面",
          amount: {
            quantity: 170,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 8,
            unit: "g",
          },
          note: "煮面水要咸",
        },
      ],
    },
    {
      name: "酱",
      items: [
        {
          name: "意式培根或猪颊肉",
          amount: {
            quantity: 113,
            unit: "g",
          },
          note: "切小丁",
          alternative: {
            name: "烟熏培根",
            amount: {
              quantity: 113,
              unit: "g",
            },
          },
        },
        {
          name: "橄榄油",
          amount: {
            quantity: 15,
            unit: "ml",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 2,
            unit: "小勺",
          },
          note: "现磨，分两次用",
        },
        {
          name: "鸡蛋",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 45,
            unit: "g",
          },
          note: "一半拌蛋，一半最后撒",
        },
        {
          name: "佩科里诺罗马诺",
          amount: {
            quantity: 45,
            unit: "g",
          },
          note: "一半拌蛋，一半最后撒",
        },
      ],
    },
  ],
  steps: [
    "锅里倒橄榄油，中小火煸培根和一半黑胡椒，熟而不焦。转最小火。",
    "鸡蛋、一半两种芝士和剩下的黑胡椒打匀。",
    "盐水煮面到有咬劲，留一杯面汤。",
    "培根锅里倒入面汤和沥干的面，拌匀。缓缓冲入蛋糊，不停翻炒 1–2 分钟，直到变成薄而亮的酱。立刻离火。",
    "拌入剩下的芝士，装盘再撒黑胡椒和芝士。",
  ],
  tips: [
    "传统做法不加奶油。火太大蛋会炒成蛋花。",
    "烟熏培根能用，但味道会盖过芝士。",
    "面汤是乳化关键，不要全部倒掉。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=vSRZRp2Ovqc",
    title: "Spaghetti alla Carbonara Recipe",
  },
};
