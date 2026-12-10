import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const zhaJiPai: Recipe = {
  id: 'zha-ji-pai',
  name: '炸鸡排',
  category: '家常菜',
  servings: 4,
  totalMinutes: 50,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '两块鸡胸切成大约 6 片。干面粉里加一点水，炸出来的壳会酥到掉渣。油温约 180°C。',
  ingredientGroups: [
    {
      name: '鸡排',
      items: [
        {
          name: '鸡胸肉',
          amount: { quantity: 2, unit: '块' },
        },
        {
          name: '生抽',
          amount: { quantity: 1.5, unit: '大勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '葱',
          amount: { quantity: 1, unit: '根' },
        },
      ],
    },
    {
      name: '面糊',
      items: [
        {
          name: '面粉',
          amount: { quantity: 90, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 120, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
      ],
    },
    {
      name: '干粉',
      items: [
        {
          name: '面粉',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '泡打粉',
          amount: { quantity: 2, unit: '小勺' },
        },
        {
          name: '小苏打',
          amount: { quantity: 0.25, unit: '小勺' },
          alternative: {
            name: '碱面',
            amount: { quantity: 0.25, unit: '小勺' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
        },
        {
          name: '水',
          amount: { quantity: 40, unit: 'g' },
          note: '拌进干粉',
        },
        {
          name: '面粉',
          amount: { quantity: 1, unit: '适量' },
          note: '旁边再放一小盘，用来垫手',
        },
        {
          name: '油',
          amount: { quantity: 1, unit: '适量' },
          note: '约 180°C',
        },
      ],
    },
  ],
  steps: [
    '鸡胸片开，用生抽、五香粉、白胡椒和姜泥抓匀。',
    '90 克面粉、牛奶和鸡蛋调成糊。另一盆 250 克面粉加泡打粉、小苏打和盐，淋入 40 克水，抓成有颗粒的干粉。',
    '鸡排先沾一层面粉，再挂糊，最后裹上那盆湿了一点的干粉。',
    '油温约 180°C，每面炸到金黄，一共大约 4 分钟。',
  ],
  tips: [
    '40 克水是拌进干粉的。全干的粉壳会硬，全湿又不会掉渣。',
    '小苏打可以换成碱面，都是 1/4 小勺。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=GyHLW3eZBJ4',
    title: '炸鸡排 Fried Chicken',
  },
};
