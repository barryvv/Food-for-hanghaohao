import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 爱尔兰牧羊人派：羊肉末配土豆泥盖，烤箱烤上色。 */
export const xiShiAiErLanYangRouPai: Recipe = {
  id: "xi-shi-ai-er-lan-yang-rou-pai",
  name: "爱尔兰羊肉派",
  category: "西餐",
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: "中等",
  summary: "洋葱和羊肉末炒香，加面粉、香料、番茄酱和汤收成稠馅，拌豌豆胡萝卜。上面铺土豆泥、奶油芝士和切达，刷蛋黄液烤到金黄。",
  ingredientGroups: [
    {
      name: "羊肉馅",
      items: [
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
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
          name: "洋葱",
          amount: {
            quantity: 1,
            unit: "个",
          },
          note: "切丁",
        },
        {
          name: "羊肉馅",
          amount: {
            quantity: 907,
            unit: "g",
          },
        },
        {
          name: "中筋面粉",
          amount: {
            quantity: 40,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 6,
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
        {
          name: "红椒粉",
          amount: {
            quantity: 2,
            unit: "g",
          },
        },
        {
          name: "肉桂粉",
          amount: {
            quantity: 0.3,
            unit: "g",
          },
          optional: true,
        },
        {
          name: "新鲜迷迭香",
          amount: {
            quantity: 4,
            unit: "g",
          },
          note: "切末",
        },
        {
          name: "蒜",
          amount: {
            quantity: 3,
            unit: "瓣",
          },
          note: "切末",
        },
        {
          name: "番茄酱",
          amount: {
            quantity: 15,
            unit: "g",
          },
        },
        {
          name: "清水或高汤",
          amount: {
            quantity: 600,
            unit: "ml",
          },
          note: "按稠度增减",
        },
        {
          name: "冷冻豌豆胡萝卜",
          amount: {
            quantity: 340,
            unit: "g",
          },
          note: "解冻沥干",
        },
      ],
    },
    {
      name: "土豆盖",
      items: [
        {
          name: "黄皮土豆",
          amount: {
            quantity: 1134,
            unit: "g",
          },
        },
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
          },
        },
        {
          name: "盐",
          amount: {
            quantity: 4,
            unit: "g",
          },
        },
        {
          name: "黑胡椒",
          amount: {
            quantity: 1,
            unit: "g",
          },
        },
        {
          name: "卡宴辣椒粉",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          optional: true,
        },
        {
          name: "奶油芝士",
          amount: {
            quantity: 55,
            unit: "g",
          },
        },
        {
          name: "爱尔兰切达",
          amount: {
            quantity: 113,
            unit: "g",
          },
          note: "没有就用普通切达",
        },
        {
          name: "蛋黄",
          amount: {
            quantity: 1,
            unit: "个",
          },
        },
        {
          name: "牛奶",
          amount: {
            quantity: 30,
            unit: "ml",
          },
          note: "和蛋黄一起刷面",
        },
      ],
    },
  ],
  steps: [
    "土豆去皮切块，盐水煮软，准备做泥。烤箱预热到 190°C。",
    "锅里化黄油和橄榄油，炒洋葱。下羊肉炒散，撒面粉、盐、胡椒、红椒粉、肉桂和迷迭香，再下蒜和番茄酱。",
    "倒入汤或水，煮到馅变稠。拌入沥干的豌豆胡萝卜，倒进烤盘。",
    "土豆沥干，加黄油、盐、胡椒、卡宴、奶油芝士和大部分切达压成泥，铺在羊肉上，表面划出纹路。",
    "蛋黄和牛奶打匀刷在土豆上，撒剩下的芝士。烤到表面金黄、馅冒泡。稍晾再切。",
  ],
  tips: [
    "用羊肉才是牧羊人派；牛肉版通常叫农舍派。",
    "馅要稠，土豆盖才不会陷下去。",
    "土豆泥不要打太稀，铺上去要能站住。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=TsrTU3CJn2c",
    title: "How to Make Irish Shepherd's Pie",
  },
};
