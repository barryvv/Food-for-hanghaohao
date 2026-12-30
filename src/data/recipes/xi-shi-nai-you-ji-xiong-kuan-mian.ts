import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 奶油鸡胸宽面：鸡胸先浸熟，煮鸡汤收浓，再和奶油、帕玛森拌面。 */
export const xiShiNaiYouJiXiongKuanMian: Recipe = {
  id: "xi-shi-nai-you-ji-xiong-kuan-mian",
  name: "奶油鸡胸宽面",
  category: "西餐",
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: "中等",
  summary: "鸡胸在鸡汤里浸熟切片。汤汁收成一半，加蒜和淡奶油，用蛋黄增稠，再和宽面、欧芹、帕玛森拌在一起焖一会儿。",
  ingredientGroups: [
    {
      name: "鸡和面",
      items: [
        {
          name: "鸡胸肉",
          amount: {
            quantity: 2,
            unit: "块",
          },
          note: "大块，约 450 克",
        },
        {
          name: "低盐鸡汤",
          amount: {
            quantity: 480,
            unit: "ml",
          },
          note: "浸鸡后收成约 240 毫升",
        },
        {
          name: "宽面",
          amount: {
            quantity: 454,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 8,
            unit: "g",
          },
          note: "煮面水，另按口味补",
        },
      ],
    },
    {
      name: "酱",
      items: [
        {
          name: "淡奶油",
          amount: {
            quantity: 480,
            unit: "ml",
          },
        },
        {
          name: "蒜",
          amount: {
            quantity: 4,
            unit: "瓣",
          },
          note: "切很细",
        },
        {
          name: "蛋黄",
          amount: {
            quantity: 2,
            unit: "个",
          },
        },
        {
          name: "意大利欧芹",
          amount: {
            quantity: 15,
            unit: "g",
          },
          note: "切碎，夏天可加一点罗勒",
        },
        {
          name: "帕玛森芝士碎",
          amount: {
            quantity: 180,
            unit: "g",
          },
          note: "必须用块状现擦，不要罐装粉",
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
  ],
  steps: [
    "鸡胸放入鸡汤，中火煮到微沸，盖盖转小火浸约 10 分钟，再关火焖 15 分钟。取出切片。",
    "把浸鸡的汤大火收成约 1 杯。同时烧开煮面水。",
    "收好的汤加蒜、黑胡椒和淡奶油，加热到刚要微沸就关火，不要大滚。",
    "蛋黄先用几勺热酱调温，再倒回锅里搅匀，尝咸淡。",
    "宽面比包装时间少煮约 1 分钟。沥干后拌欧芹、一半芝士和奶油酱，盖盖焖 1 分钟。",
    "放入鸡片和剩下的芝士，再焖 1–2 分钟让面把酱吸进去。装盘再撒芝士和欧芹。",
  ],
  tips: [
    "鸡汤不收浓，酱会太稀。",
    "没有好帕玛森，这道面就不值得做。",
    "面要欠熟一点，后面焖的时候才会刚好。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=mS5XRg5Tfms",
    title: "Chicken Fettuccine Alfredo Recipe",
  },
};
