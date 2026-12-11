import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const suWuXianShuiJiao: Recipe = {
  id: 'su-wu-xian-shui-jiao',
  name: '素五鲜水饺',
  category: '面食',
  servings: 6,
  totalMinutes: 90,
  activeMinutes: 50,
  timeApproximate: true,
  difficulty: '中等',
  summary: '大约 70 个。皮是 400 克面粉、190 克水、1 克盐。',
  ingredientGroups: [
    {
      name: '皮',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
        },
        {
          name: '水',
          amount: { quantity: 190, unit: 'g' },
        },
      ],
    },
    {
      name: '馅',
      items: [
        {
          name: '韭菜',
          amount: { quantity: 180, unit: 'g' },
        },
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '油豆腐',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '花菇',
          amount: { quantity: 80, unit: 'g' },
        },
        {
          name: '泡发木耳',
          amount: { quantity: 50, unit: 'g' },
        },
        {
          name: '香油',
          amount: { quantity: 2, unit: '大勺' },
        },
        {
          name: '虾粉',
          amount: { quantity: 20, unit: 'g' },
        },
        {
          name: '蚝油',
          amount: { quantity: 1, unit: '大勺' },
        },
        {
          name: '生姜泥',
          amount: { quantity: 1, unit: '小勺' },
        },
        {
          name: '五香粉',
          amount: { quantity: 0.125, unit: '小勺' },
        },
        {
          name: '盐',
          amount: { quantity: 0.5, unit: '小勺' },
        },
      ],
    },
  ],
  steps: [
    '1 克盐化进 190 克水，和面粉揉成饺皮。',
    '鸡蛋炒散。韭菜、油豆腐、花菇、木耳切碎。',
    '加香油、虾粉、蚝油、姜、五香粉和半小勺盐拌匀。',
    '包约 70 个，煮熟。',
  ],
  tips: [
    '皮里的盐只有 1 克，馅里另有半小勺。',
    '虾粉是 20 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=76K8D_cwcvU',
    title: '素五鲜水饺',
  },
};
