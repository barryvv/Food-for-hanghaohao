import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const puShiDanTa: Recipe = {
  id: 'pu-shi-dan-ta',
  name: '葡式蛋挞',
  category: '烘焙',
  servings: 9,
  totalMinutes: 90,
  activeMinutes: 45,
  timeApproximate: true,
  difficulty: '较难',
  summary: '大约 18 个。下面是她的传统蛋挞液。减糖那套标成可选，两套不要叠在一起。260°C 烤 12–13 分钟。',
  ingredientGroups: [
    {
      name: '挞皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 150, unit: 'g' },
          alternative: {
            name: '低筋面粉',
            amount: { quantity: 150, unit: 'g' },
          },
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '无盐黄油',
          amount: { quantity: 85, unit: 'g' },
          note: '裹进面皮',
        },
      ],
    },
    {
      name: '传统蛋挞液',
      items: [
        {
          name: '水',
          amount: { quantity: 185, unit: 'g' },
        },
        {
          name: '糖',
          amount: { quantity: 200, unit: 'g' },
        },
        {
          name: '桂皮',
          amount: { quantity: 1, unit: '根' },
        },
        {
          name: '柠檬皮',
          amount: { quantity: 2, unit: '片' },
        },
        {
          name: '面粉',
          amount: { quantity: 25, unit: 'g' },
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 17, unit: 'g' },
        },
        {
          name: '牛奶',
          amount: { quantity: 250, unit: 'g' },
        },
        {
          name: '蛋黄',
          amount: { quantity: 5, unit: '个' },
        },
      ],
    },
    {
      name: '减糖蛋挞液',
      items: [
        {
          name: '牛奶',
          amount: { quantity: 180, unit: 'g' },
          optional: true,
        },
        {
          name: '重奶油',
          amount: { quantity: 200, unit: 'g' },
          note: '脂肪约 35%',
          optional: true,
        },
        {
          name: '糖',
          amount: { quantity: 60, unit: 'g' },
          optional: true,
        },
        {
          name: '蛋黄',
          amount: { quantity: 3, unit: '个' },
          optional: true,
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
          optional: true,
        },
      ],
    },
  ],
  steps: [
    '面粉、盐和水和成皮，包入 85 克黄油，折叠几次，冷藏后再擀。筋强的面粉容易回缩，可以一半低筋一半中筋。入模后醒半小时再烤。',
    '传统蛋液：水和糖加桂皮、柠檬皮煮到糖化，放凉。拌入面粉、淀粉、牛奶和蛋黄，过筛。',
    '若改用减糖配方，就不要再加传统那一套。',
    '蛋液倒进挞皮。预热 260°C 烤 12–13 分钟，大约 10 分钟时把烤盘转一下。',
  ],
  tips: [
    '她说温度不够、烤太久，蛋液会严重塌。要高温快烤。',
    '减糖配方整组都是可选的，和传统配方二选一。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=-83188U6O8w',
    title: '葡式蛋挞 Portuguese Egg Tarts',
  },
};
