import type { Recipe } from '../types';

/** 家常西餐。按日常晚饭写的用量和步骤，方便在家做。 */
export const xiShiSuanXiangKaoJi: Recipe = {
  id: 'xi-shi-suan-xiang-kao-ji',
  name: '蒜香烤鸡',
  category: '西餐',
  servings: 4,
  totalMinutes: 90,
  activeMinutes: 25,
  timeApproximate: true,
  difficulty: '中等',
  summary: '一整只鸡，黄油蒜香塞进皮和腔里，200°C 烤到皮脆肉嫩。配土豆和柠檬，一盘就能当正餐。',
  ingredientGroups: [
    {
      name: '鸡',
      items: [
        {
          name: '整鸡',
          amount: {
            quantity: 1500,
            unit: 'g',
          },
          note: '约 1.5 公斤',
        },
        {
          name: '盐',
          amount: {
            quantity: 10,
            unit: 'g',
          },
        },
        {
          name: '黑胡椒',
          amount: {
            quantity: 3,
            unit: 'g',
          },
        },
      ],
    },
    {
      name: '黄油蒜香',
      items: [
        {
          name: '黄油',
          amount: {
            quantity: 60,
            unit: 'g',
          },
          note: '软化',
        },
        {
          name: '大蒜',
          amount: {
            quantity: 4,
            unit: '瓣',
          },
          note: '剁末',
        },
        {
          name: '柠檬',
          amount: {
            quantity: 1,
            unit: '个',
          },
          note: '半个塞腔，半个榨汁',
        },
        {
          name: '迷迭香或百里香',
          amount: {
            quantity: 3,
            unit: '枝',
          },
        },
      ],
    },
    {
      name: '配烤',
      items: [
        {
          name: '土豆',
          amount: {
            quantity: 500,
            unit: 'g',
          },
          note: '切块',
        },
        {
          name: '橄榄油',
          amount: {
            quantity: 20,
            unit: 'ml',
          },
        },
      ],
    },
  ],
  steps: ['烤箱预热到 200°C。鸡内外擦干，抹盐和黑胡椒。', '软黄油和蒜末、一半柠檬汁、少许盐拌匀。拨开鸡胸皮，把黄油塞进皮下，余下抹在表面。', '腔里塞半个柠檬和香草。土豆块拌橄榄油、盐，铺在烤盘四周，鸡放中间。', '烤约 60–70 分钟，中途用盘底汁淋一次。腿根戳一下，汁水清澈即可。', '出炉歇 10 分钟再切，配土豆一起上。'],
  tips: ['皮要擦干，黄油才能贴住，烤出来才脆。', '不同烤箱火力差得大，最后 10 分钟盯着皮色。', '歇一歇再切，胸肉不会干。'],
};
