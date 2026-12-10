import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const qingJiaoNiuRou: Recipe = {
  id: 'qing-jiao-niu-rou',
  name: '青椒牛肉',
  category: '家常菜',
  servings: 2,
  totalMinutes: 30,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '200 克嫩牛肉。先用盐水泡，再用小苏打和淀粉上浆。青椒和洋葱各 50 克。',
  ingredientGroups: [
    {
      name: '牛肉',
      items: [
        {
          name: '牛肉',
          amount: { quantity: 200, unit: 'g' },
          note: '里脊或较嫩的后腿',
        },
        {
          name: '水',
          amount: { quantity: 500, unit: 'g' },
          note: '2 杯，用来泡肉',
        },
        {
          name: '盐',
          amount: { quantity: 8, unit: 'g' },
          note: '1 小勺，化进泡肉的水',
        },
        {
          name: '小苏打',
          amount: { quantity: 0.125, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '老抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺，上浆',
        },
        {
          name: '玉米淀粉',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '不到 1 克',
        },
        {
          name: '水',
          amount: { quantity: [10, 15], unit: 'g' },
          note: '2–3 小勺，调浆',
        },
        {
          name: '油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺，抓进肉里',
        },
      ],
    },
    {
      name: '配菜',
      items: [
        {
          name: '生姜',
          amount: { quantity: 5, unit: 'g' },
        },
        {
          name: '蒜末',
          amount: { quantity: 10, unit: 'g' },
        },
        {
          name: '干辣椒',
          amount: { quantity: 8, unit: 'g' },
        },
        {
          name: '青椒',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '洋葱',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '老抽',
          amount: { quantity: 5, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '油',
          amount: { quantity: 10, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
      ],
    },
  ],
  steps: [
    '牛肉切薄片，泡进 500 克水加 8 克盐的盐水里，捞出挤干。',
    '加小苏打、白胡椒、5 克老抽、很少的淀粉和 10–15 克水抓匀，再抓入 10 克油。',
    '锅烧热，滑散牛肉，盛出。',
    '用 10 克油炒香姜、蒜和干辣椒，下青椒和洋葱，加 5 克老抽和 1 克盐，倒回牛肉快炒。',
  ],
  tips: [
    '泡肉的 8 克盐大部分会随水倒掉。炒菜时只有 1 克盐。',
    '淀粉不到 1 克。浆厚了肉片会糊。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=olAw2chcBow',
    title: '青椒牛肉 如何炒出嫩滑的牛肉  Beef Stir Fry',
  },
};
