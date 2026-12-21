import type { Recipe } from '../types';

/** 用量来自小高姐公开视频简介，步骤按她的做法重写。 */
export const niuNaiTuSi: Recipe = {
  id: 'niu-nai-tu-si',
  name: '牛奶吐司',
  category: '烘焙',
  servings: 8,
  totalMinutes: 180,
  activeMinutes: 40,
  timeApproximate: true,
  difficulty: '中等',
  summary: '不用面包机的软吐司。开水烫一部分面，再补温牛奶，烤出来组织细。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        {
          name: '中筋面粉',
          amount: { quantity: 400, unit: 'g' },
          note: '2 杯半多一些',
        },
        {
          name: '糖',
          amount: { quantity: 12, unit: 'g' },
          note: '1 大勺',
        },
        {
          name: '盐',
          amount: { quantity: 1, unit: 'g' },
          note: '1/8 小勺',
        },
        {
          name: '开水',
          amount: { quantity: 83, unit: 'g' },
          note: '1/3 杯',
        },
        {
          name: '温牛奶',
          amount: { quantity: 167, unit: 'g' },
          note: '约 35°C，2/3 杯。空气潮湿可少 15–30 克',
        },
        {
          name: '酵母',
          amount: { quantity: 3, unit: 'g' },
          note: '1 小勺',
        },
        {
          name: '鸡蛋',
          amount: { quantity: 2, unit: '个' },
        },
        {
          name: '油',
          amount: { quantity: 24, unit: 'g' },
          note: '2 大勺',
        },
      ],
    },
    {
      name: '表面',
      items: [
        {
          name: '蛋液',
          amount: { quantity: 1, unit: '适量' },
          note: '刷面',
        },
      ],
    },
  ],
  steps: [
    '开水先和一部分面粉拌开，再加入温牛奶、酵母、糖、盐、鸡蛋和油，揉到光滑。',
    '盖上发酵到体积明显变大。排气后整形成吐司，放进模具再发到八九分满。',
    '表面刷薄蛋液。烤箱预热到 190°C，烤 30–35 分钟，上色后可以盖一张锡纸。',
    '出炉后趁热脱模，放凉再切片。',
  ],
  tips: [
    '她注明潮湿的地方要少加 15–30 克牛奶，面团才不会软到塌。',
    '盐只有 1 克，别按咸面包的习惯多加。',
  ],
  source: {
    author: '小高姐',
    url: 'https://www.youtube.com/watch?v=VknoqZ9IZjc',
    title: '柔软牛奶吐司 无需机器 手工操作 Soft Milk Loaf',
  },
};
