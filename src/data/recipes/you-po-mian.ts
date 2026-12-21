import type { Recipe } from '../types';

/** 陕西家常宽面。数量按 2 人份写，App 里可以按人份换算。 */
export const youPoMian: Recipe = {
  id: 'you-po-mian',
  name: '油泼面',
  category: '面食',
  servings: 2,
  totalMinutes: 105,
  activeMinutes: 30,
  timeApproximate: true,
  difficulty: '中等',
  summary:
    '陕西家常宽面。面醒透之后扯成宽片，浇头是滚油泼香的辣椒、蒜末和芝麻，最后淋上生抽和香醋。大半时间在醒面，真正动手大约半小时。',
  ingredientGroups: [
    {
      name: '面团',
      items: [
        { name: '中筋面粉', amount: { quantity: 300, unit: 'g' } },
        {
          name: '清水',
          amount: { quantity: [165, 170], unit: 'g' },
          note: '约占面粉 55%',
        },
        { name: '盐', amount: { quantity: 3, unit: 'g' } },
        {
          name: '植物油',
          amount: { quantity: 15, unit: 'ml' },
          note: '抹剂子',
        },
      ],
    },
    {
      name: '浇头',
      items: [
        {
          name: '小油菜',
          amount: { quantity: 100, unit: 'g' },
          alternative: { name: '绿豆芽', amount: { quantity: 100, unit: 'g' } },
        },
        {
          name: '小葱',
          amount: { quantity: 2, unit: '根' },
          approx: { quantity: 20, unit: 'g' },
        },
        {
          name: '大蒜',
          amount: { quantity: 4, unit: '瓣' },
          approx: { quantity: 15, unit: 'g' },
        },
        { name: '辣椒面', amount: { quantity: 15, unit: 'g' } },
        { name: '白芝麻', amount: { quantity: 8, unit: 'g' } },
        {
          name: '花椒粉',
          amount: { quantity: 1, unit: 'g' },
          optional: true,
        },
      ],
    },
    {
      name: '调味',
      items: [
        { name: '生抽', amount: { quantity: 30, unit: 'ml' } },
        { name: '香醋', amount: { quantity: 20, unit: 'ml' } },
        { name: '盐', amount: { quantity: 2, unit: 'g' } },
      ],
    },
    {
      name: '泼油',
      items: [{ name: '菜籽油', amount: { quantity: 50, unit: 'ml' } }],
    },
  ],
  steps: [
    '把面团用的盐化进清水里，搅到完全溶开。',
    '面粉放在盆里，盐水分数次倒进去，先搅成絮状，再揉成一个团。',
    '盖上，醒 15 分钟，让面粉把水吃匀。',
    '再揉到表面光滑，分成小剂子。2 人份大约分成 4 到 6 个。',
    '剂子搓成条，表面抹一层植物油，盖上保鲜膜，醒至少 1 小时。时间越长越容易扯开。',
    '小葱切花，大蒜切末，小油菜洗净。如果用绿豆芽，也洗净沥干。',
    '案板上把剂子压扁，按住两头，慢慢抻成宽面。',
    '锅中水烧开后下面。煮的过程中点两次冷水，等面煾熟、还留着嚼劲时捞出。',
    '用煮面的汤把青菜焯烫到断生，捞出沥干。',
    '宽面盛碗，铺上青菜，撒上蒜末、葱花、辣椒面、白芝麻、花椒粉和调味的盐。',
    '菜籽油烧到冒轻烟，大约 180–200°C，立刻泼在碗里的调料上。',
    '淋入生抽和香醋，拌匀，趁热上桌。',
  ],
  tips: [
    '醒面越久越好扯。赶时间也至少醒满 1 小时，油抹匀再盖上，面皮才不会粘住。',
    '油温要够。油面开始冒烟再泼，辣椒面和芝麻才会香。',
    '面不要煮过头。点两次冷水，是为了让面条内外都熟、又还嚼得动。',
    '辣椒面宜选粗细混合、不太辣的种类，泼出来香，也不会盖过醋和芝麻。',
  ],
};
