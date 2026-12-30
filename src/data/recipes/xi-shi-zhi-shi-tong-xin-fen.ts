import type { Recipe } from '../types';

/** 按约翰主厨 YouTube 烤芝士通心粉：白酱、切达、面包糠脆顶。用量按视频和配套文字改成克和毫升。 */
export const xiShiZhiShiTongXinFen: Recipe = {
  id: "xi-shi-zhi-shi-tong-xin-fen",
  name: "芝士通心粉",
  category: "西餐",
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 30,
  difficulty: "中等",
  summary: "黄油面粉做白酱，牛奶慢慢倒进去，拌进切达和一点第戎芥末，和弯管面一起烤。面上撒面包糠，烤出一层脆壳。",
  ingredientGroups: [
    {
      name: "白酱",
      items: [
        {
          name: "无盐黄油",
          amount: {
            quantity: 57,
            unit: "g",
          },
        },
        {
          name: "中筋面粉",
          amount: {
            quantity: 30,
            unit: "g",
          },
        },
        {
          name: "全脂牛奶",
          amount: {
            quantity: 720,
            unit: "ml",
          },
          note: "先倒一部分化开面糊，再倒完",
        },
        {
          name: "干百里香",
          amount: {
            quantity: 0.25,
            unit: "小勺",
          },
          optional: true,
        },
        {
          name: "卡宴辣椒粉",
          amount: {
            quantity: 0.25,
            unit: "小勺",
          },
          optional: true,
        },
        {
          name: "白胡椒",
          amount: {
            quantity: 0.125,
            unit: "小勺",
          },
          optional: true,
        },
        {
          name: "伍斯特酱",
          amount: {
            quantity: 0.25,
            unit: "小勺",
          },
          optional: true,
        },
        {
          name: "盐",
          amount: {
            quantity: 5,
            unit: "g",
          },
        },
        {
          name: "肉豆蔻",
          amount: {
            quantity: 1,
            unit: "小撮",
          },
          note: "现擦更好",
          optional: true,
        },
        {
          name: "第戎芥末",
          amount: {
            quantity: 1,
            unit: "小勺",
          },
        },
        {
          name: "切达芝士碎",
          amount: {
            quantity: 340,
            unit: "g",
          },
          note: "约 3 杯，留一小部分撒面",
        },
      ],
    },
    {
      name: "面和顶",
      items: [
        {
          name: "弯管通心粉",
          amount: {
            quantity: 227,
            unit: "g",
          },
          note: "浓郁版用 8 盎司；想淡一点可加到 340 克",
        },
        {
          name: "面包糠",
          amount: {
            quantity: 30,
            unit: "g",
          },
          note: "日式粗面包糠更好",
        },
        {
          name: "黄油",
          amount: {
            quantity: 14,
            unit: "g",
          },
          note: "拌面包糠",
        },
      ],
    },
  ],
  steps: [
    "烤箱预热到 200°C。大锅盐水煮通心粉，比包装时间少 1 分钟，沥干。",
    "中火化黄油，倒入面粉搅成浅色面糊，煮 3–4 分钟去掉生粉味。可在这时加入百里香、卡宴和白胡椒。",
    "先倒入一部分冷牛奶迅速搅开，再倒完剩下的牛奶。中火煮到微沸变稠，再小火煮约 8 分钟。",
    "关火，分次拌入大部分芝士和芥末、盐，尝味。需要时可擦一点肉豆蔻。",
    "烤盘里倒入通心粉和芝士酱拌匀，撒上剩下的芝士。面包糠拌融化黄油，薄薄铺一层。",
    "烤约 20 分钟，直到表面金黄起泡。稍晾再盛。",
  ],
  tips: [
    "冷牛奶配热面糊不容易结块。",
    "面少酱多更浓；一整磅面也能吃，只是没有那么稠。",
    "面包糠不要铺太厚，薄薄一层才会脆。",
  ],
  source: {
    author: "约翰主厨",
    url: "https://www.youtube.com/watch?v=coYqrXsDPdU",
    title: "Macaroni and Cheese Recipe | Thomas Jefferson's Mac and Cheese",
  },
};
