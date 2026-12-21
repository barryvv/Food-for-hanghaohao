import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const keLiBing: Recipe = {
  id: 'ke-li-bing',
  name: '可丽饼',
  category: '主食',
  servings: 4,
  totalMinutes: 30,
  activeMinutes: 20,
  timeApproximate: true,
  difficulty: '简单',
  summary: '十二张。鸡蛋 3 个，水和橙汁各 250 克。液体也可以改成两杯牛奶。面粉 200 克。',
  ingredientGroups: [
    {
      name: '面糊',
      items: [
        {
          name: '鸡蛋',
          amount: { quantity: 3, unit: '个' },
        },
        {
          name: '水',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯',
        },
        {
          name: '橙汁',
          amount: { quantity: 250, unit: 'g' },
          note: '1 杯。整份液体也可改成 2 杯牛奶',
        },
        {
          name: '橙子皮',
          amount: { quantity: 5, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 2, unit: 'g' },
          note: '1/4 小勺',
        },
        {
          name: '油',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
        {
          name: '中筋面粉',
          amount: { quantity: 200, unit: 'g' },
          note: '蓬松量 1 又 1/3 杯',
        },
      ],
    },
  ],
  steps: [
    '鸡蛋、水、橙汁、橙皮、糖、盐和油打匀，拌入面粉，不要有疙瘩。',
    '醒一会儿。',
    '平锅刷薄油，摊 12 张薄饼，两面刚上色就盛。',
  ],
  tips: [
    '不用橙汁时，水和橙汁一起换成两杯牛奶，不要三样都加。',
    '橙皮是 5 克。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=UQaTXU3MFOQ',
    title: '可丽饼 French Crepes',
  },
};
