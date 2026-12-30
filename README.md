# 家常菜单

个人手机菜谱。内置的菜写在这个仓库里，自己在 App 里添加的菜只存在这台手机上。界面是简体中文，浅色和深色都会跟着系统走。

## 在手机上打开（Expo Go）

1. 手机安装 [Expo Go](https://expo.dev/go)（iOS 的 App Store，或 Android 的应用商店）。
2. 电脑安装 Node.js 22.13 或更新的版本。
3. 在这个目录执行：

```bash
npm install
npx expo start
```

4. 手机和电脑连同一个 Wi-Fi。
5. Android：打开 Expo Go，扫描终端里的二维码。iOS：用系统相机扫描二维码，再跳进 Expo Go。
6. 扫不到的话，改用隧道：`npx expo start --tunnel`。

想先在浏览器里看：`npx expo start --web`。

检查类型和代码风格：

```bash
npx tsc --noEmit
npx expo lint
```

## 以后装到手机上（不靠 Expo Go）

`eas.json` 已经写好，`app.json` 里也有 iOS 包名 `com.jiachang.caidan` 和 Android 包名。`preview` 用来装到自己的手机上，`production` 用来上架。

```bash
npm install -g eas-cli
eas login
eas init
eas build --profile preview --platform android
```

Android 的 preview 会打出一个可以直接安装的 APK。iOS 同样用 `preview`，需要 Apple 开发者账号，并且只能装到注册过的设备上。上架用：

```bash
eas build --profile production --platform all
```

`eas init` 会把 Expo 项目编号写进配置，这一步需要你自己的 Expo 账号。

## 用 Expo Go 打开已发布的更新（不用一直开着电脑）

网页版发布后，手机用 Safari 打开链接即可。若还想在 Expo Go 里打开，走 EAS Update：

1. 登录 Expo 账号：`npx eas-cli login`（或设置 `EXPO_TOKEN`）。
2. `npx eas-cli init`，把 `extra.eas.projectId` 和 `updates.url` 写进 `app.json`。
3. `npx eas-cli update --channel preview --message "preview" --environment preview`。
4. 用 Expo Go 扫 CLI 给出的二维码，或打开 `exp://u.expo.dev/...` 链接。手机上的 Expo Go 必须支持本项目的 SDK 58。

这条路不需要 Apple 开发者账号，但必须有 Expo 账号。没有账号时不要上传。

## 菜谱存在哪

- 内置菜：`src/data/recipes/`，一个菜一个 TypeScript 文件，并在 `src/data/recipes/index.ts` 里登记。含油泼面等中式、小高姐系列（`source.author` 为小高姐），以及「西餐」分类下按戈登·拉姆齐、雅克·佩潘、杰米·奥利弗等公开配方改写的家常做法（`xi-shi-*.ts`）。中文步骤为自家改写，不是原文照搬。
- 在 App 里添加或改编的菜：存在这台设备的本地存储里（AsyncStorage，键名 `jiachang.userRecipes.v1`），不会写回仓库。换手机、卸载或清掉数据就会没了。想一直留着，就把它写成上面的文件。

打开菜单时，两类菜会合在一起。自己的菜排在前面，并标着「我的」。如果本地有一道菜用了和内置菜相同的 id，以本地这份为准。

## 家庭点菜

底部有两个页签：菜单和日程。

- 设置里添加家人（名字、表情、颜色）。
- 菜单卡片或菜谱页的「点菜」把这道菜放进某一天的早餐、午餐、晚餐或加餐，可以写钟点、谁点的、备注（比如少辣）和份量。日程里某一餐的「点菜」会先记住那一顿，回到菜单再选菜。
- 日程按周切换日期。每顿列出菜和是谁想吃，可以改期、删除，或标成做好了。
- 采购清单按日期范围把还没做的菜的食材加总（按点菜时的份量换算），可以勾选。勾选和点菜记录都留在这台手机上。

这些记录存在 AsyncStorage，键名 `jiachang.household.v1`，一份文档里有 `members`、`orders`、`shoppingChecks`。每条记录有 `id` 和 `updatedAt`，删除会留下 `deletedAt`。

## 家庭共享（多台手机）

设置页可以「创建家庭」或「加入家庭」：

1. 先在本机启动同步服务：`cd family-api && npm install && npm run dev`（默认 `http://127.0.0.1:8787`）。
2. Expo 环境变量 `EXPO_PUBLIC_FAMILY_API_URL` 指向该地址；真机请改成电脑的局域网 IP。
3. 一人创建家庭，把 6 位邀请码发给家人；其他人加入后，点菜/日程/采购勾选会按记录合并同步。
4. 退出家庭共享只断开同步，本机已有的菜谱和本地记录还在。

同步服务代码在 `family-api/`。本地无数据库时用文件存储；若配置了 `DATABASE_URL`（发布到 Cursor 托管时由平台注入），则改用 Postgres。

## 添加一道内置菜

1. 复制 `src/data/recipes/you-po-mian.ts`，改成新文件，例如 `src/data/recipes/tomato-egg.ts`。
2. 改 `id`、菜名和内容。`id` 用小写英文和短横线，整个仓库里不能重复，例如 `tomato-egg`。
3. 打开 `src/data/recipes/index.ts`，把这道菜 import 进来，放进 `builtinRecipes` 数组。
4. 保存。Expo 一般会自动刷新；没有的话在终端按 `r`。

数量写成数字，不要写进句子里。这样详情页可以按人份换算。区间用数组，例如清水 165–170g：

```ts
amount: { quantity: [165, 170], unit: 'g' }
```

## 字段

类型在 `src/data/types.ts`。一份菜是一个 `Recipe`：

| 字段 | 含义 |
| --- | --- |
| `id` | 稳定 id。内置菜用小写英文和短横线。 |
| `name` | 菜名。 |
| `category` | 菜单上的分类，例如「面食」「西餐」。菜单芯片会把「西餐」等常用类排在前面，也可按 `source.author`（如小高姐）筛选。 |
| `servings` | 这些食材对应的人份。 |
| `totalMinutes` | 总用时，分钟，含醒发、等待。油泼面是 105。 |
| `activeMinutes` | 动手时间，分钟。不能比总用时长。 |
| `timeApproximate` | 可选。为 `true` 时，时间前面显示「约」。 |
| `difficulty` | `简单`、`中等` 或 `较难`。 |
| `summary` | 简介，可以是空字符串。 |
| `ingredientGroups` | 分组食材。每组有 `name` 和 `items`。 |
| `steps` | 做法，从备料到装盘，一步一条。至少一步。 |
| `tips` | 小贴士，可以是空数组。 |
| `source` | 可选。出处，旧菜谱可以不写。有的话详情页会显示「来源：作者」，点按打开链接。 |

`source` 写成 `{ author, url, title? }`。例如小高姐视频 `{ author: '小高姐', url: 'https://www.youtube.com/watch?v=...', title: '视频标题' }`，或西餐大厨公开配方 `{ author: '戈登·拉姆齐', url: '...', title: 'Scrambled Eggs' }`。详情页会显示「来源：作者 · 标题」，点按打开原文或视频。自己在手机里添加的菜不用填。 |

一味食材：

| 字段 | 含义 |
| --- | --- |
| `name` | 食材名。 |
| `amount` | 可选。`{ quantity, unit }`。`quantity` 是数字或 `[最小, 最大]`。 |
| `approx` | 可选。会跟着份量换算的大约折合，例如 2 根大约 20g。 |
| `note` | 可选。不参与换算的说明，例如「抹剂子」「约占面粉 55%」。 |
| `optional` | 可选。为 `true` 时显示「可选」。 |
| `alternative` | 可选。替换食材，写 `name`，需要的话再写 `amount`。 |

单位沿用习惯写法：`g`、`ml` 紧挨数字；`根`、`瓣` 这类量词前面会空一格。没有固定用量时，可以把 `unit` 写成 `适量` 并且不写数量。

短例子：

```ts
import type { Recipe } from '../types';

export const tomatoEgg: Recipe = {
  id: 'tomato-egg',
  name: '番茄炒蛋',
  category: '家常菜',
  servings: 2,
  totalMinutes: 15,
  activeMinutes: 15,
  difficulty: '简单',
  summary: '酸甜的番茄汁裹着蛋，下饭。',
  ingredientGroups: [
    {
      name: '主料',
      items: [
        { name: '鸡蛋', amount: { quantity: 3, unit: '个' } },
        { name: '番茄', amount: { quantity: 2, unit: '个' }, approx: { quantity: 300, unit: 'g' } },
        { name: '小葱', amount: { quantity: 1, unit: '根' }, optional: true },
      ],
    },
  ],
  steps: ['鸡蛋打散，番茄切块。', '先炒蛋盛出，再炒番茄，合在一起收汁。'],
  tips: ['番茄先出汁再放蛋，不容易老。'],
};
```

登记：

```ts
import { tomatoEgg } from './tomato-egg';

export const builtinRecipes: readonly Recipe[] = [youPoMian, tomatoEgg];
```

## 在 App 里自己添加

菜单右上角「添加」。可以写菜名、类别、份量、用时、动手时间、难度、简介、分组食材、步骤和小贴士。食材数量填 `300` 或 `165-170`，单位填 `g`、`ml`、`根`。点「更多」可以写备注、大约折合、是否可省略，以及替换食材。

保存之后，关掉 App 再打开，这道菜还在，并标着「我的」。编辑和删除也只影响这台手机。

内置菜不能直接改仓库里的原文。详情页的「改编」会复制一份到手机上，原菜还在。

详情页可以加减人份。食材清单（含区间、大约折合和替换用量）会按比例换算；做法里的时间、油温、次数不会改。回到原来的人份时，显示录入的原始数字。

「开始做菜」一步一屏，这一页会保持屏幕常亮。

## 外观

默认跟随系统的浅色或深色。菜单右上角的「自动 / 浅色 / 深色」可以切换，选择记在这台手机上（键名 `jiachang.theme.v1`）。
