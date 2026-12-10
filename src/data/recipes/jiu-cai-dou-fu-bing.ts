import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const jiuCaiDouFuBing: Recipe = {
  id: 'jiu-cai-dou-fu-bing',
  name: '韭菜豆腐饼',
  category: '面食',
  servings: 3,
  totalMinutes: 50,
  activeMinutes: 35,
  timeApproximate: true,
  difficulty: '中等',
  summary: '半烫面，水面各 65 克。韭菜 240 克，老豆腐半块约 250 克。炒豆腐的盐和花椒粉她写适量。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
          alternative: {
            name: '饺子粉',
            amount: { quantity: 200, unit: 'g' },
          },
        },
        {
          name: '开水',
          amount: { quantity: 65, unit: 'g' },
        },
        {
          name: '室温水',
          amount: { quantity: 65, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '韭菜',
          amount: { quantity: 240, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 4, unit: '个' },
          note: '先炒',
        },
        {
          name: '盐',
          amount: { quantity: 0.25, unit: '小勺' },
          note: '炒蛋',
        },
        {
          name: '老豆腐',
          amount: { quantity: 250, unit: 'g' },
          note: '半块',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: '适量' },
          note: '炒豆腐',
        },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: '适量' },
          note: '炒豆腐',
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '白胡椒粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 0.5, unit: '小勺' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 1, unit: '个' },
          note: '拌进馅里',
        },
      ],
    },
  ],
  steps: [
    '开水烫面，再加室温水，揉成柔软的皮。',
    '四个鸡蛋加 1/4 小勺盐炒散。豆腐用适量盐和花椒粉炒过。',
    '韭菜挤干，和蛋、豆腐、蚝油、五香粉、胡椒、姜泥，再打进 1 个生鸡蛋。',
    '包成薄饼，烙熟。皮厚了会硬。',
  ],
  tips: [
    '炒豆腐的盐和花椒粉没有数。',
    '生鸡蛋是最后拌进馅的那一个，和炒的四个分开。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=J_P2NNrhSM8',
    title: '韭菜馅饼',
  },
};
