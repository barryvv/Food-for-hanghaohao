# 家常菜单 · iOS TestFlight 发布指南

只做 iPhone（iOS）。本仓库已写好 `eas.json` / `app.json`，**不要在账号未就绪时跑签名、真机 build 或 upload**。账号通过后按下面命令操作。

建议的 Bundle Identifier（可在 `app.json` → `expo.ios.bundleIdentifier` 改）：

```text
com.barryvv.jiachangcaidan
```

导出合规已设为「不使用需申报的加密」：`ios.config.usesNonExemptEncryption: false`（同时写入 `ITSAppUsesNonExemptEncryption`），避免每次上传都卡在 Missing Compliance。

---

## 你需要先准备好的东西

1. **已批准的 Apple Developer Program**（付费账号）。
2. **Expo 账号**（[expo.dev](https://expo.dev) 注册/登录）。
3. 电脑已装 **Node.js 22+**，本仓库已 `npm install`。
4. （推荐）App Store Connect **API Key**：Issuer ID、Key ID、`.p8` 文件；或准备好能交互登录的 Apple ID。
5. App Store Connect 里的 **App 记录**（可在第一次 `eas submit` 时自动创建，或事先手建）。
6. 外部测试好友的 **邮箱**（他们手机需安装 TestFlight）。

`.p8` 等密钥不要提交进 git（仓库已忽略 `*.p8`）。

---

## 1. 登录 Expo 并关联项目

在仓库根目录：

```bash
npm install -g eas-cli
eas login
eas whoami
eas init
```

`eas init` 会把 Expo 项目 ID 写进配置（或提示链接已有项目）。按提示完成即可。

查看当前解析到的 iOS 配置：

```bash
npx expo config --type public
```

确认 `ios.bundleIdentifier` 为你想要的包名（默认建议 `com.barryvv.jiachangcaidan`）。

首次使用远程 build 号时，可把本地起点同步到 Expo（可选）：

```bash
eas build:version:set
```

选择 iOS，并同意把 `appVersionSource` 保持为 `remote`。`eas.json` 里 production 已开 `autoIncrement: true`，之后每次 production 构建会自动加 `buildNumber`。

---

## 2. 配置 Apple 凭据（账号批准后）

交互式（本机登录 Apple ID，让 EAS 代管证书与描述文件）：

```bash
eas credentials --platform ios
```

选择 **production** 配置，按提示登录 Apple 开发者账号并生成/选择分发证书与 App Store 描述文件。

若用 **App Store Connect API Key**（适合以后非交互提交）：

1. 打开 [App Store Connect → 用户和访问 → 密钥](https://appstoreconnect.apple.com/access/integrations/api)。
2. 创建密钥（Team Key 需 Account Holder / Admin；否则用 Individual Key，仅限提交）。
3. 记下 **Issuer ID**、**Key ID**，下载 **`.p8`**（只下一次）。
4. 把 `.p8` 放在本机安全路径（不要进仓库），例如 `~/secrets/AuthKey_XXXXXX.p8`。
5. 在 `eas.json` 的 `submit.production.ios` 里补上（路径按你本机改）：

```json
{
  "submit": {
    "production": {
      "ios": {
        "language": "zh-Hans",
        "ascAppId": "你的 App Store Connect Apple ID 数字",
        "appleTeamId": "你的 10 位 Team ID",
        "ascApiKeyPath": "/绝对路径/AuthKey_XXXXXX.p8",
        "ascApiKeyIssuerId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "ascApiKeyId": "XXXXXXXXXX"
      }
    }
  }
}
```

- **ascAppId**：App Store Connect → 你的 App → App 信息 → 通用信息里的 **Apple ID**（一串数字）。
- **appleTeamId**：Apple Developer 会员页或 App Store Connect 里的 Team ID。
- Individual Key 时通常**不要**填 `ascApiKeyIssuerId`（以 EAS 当前文档为准）。

也可以不改 `eas.json`，每次 `eas submit` 时交互登录。

---

## 3. 打 iOS production 包（云端）

```bash
eas build -p ios --profile production
```

- 不要加 `--local`，除非你本机有完整 Xcode 且明确要本地编。
- 首次会确认 Bundle Identifier、凭据；同意让 EAS 创建 App Store 用证书即可。
- 完成后在 [expo.dev](https://expo.dev) 项目页可下载 `.ipa` 或复制 Build ID。

只模拟器、不上传商店时可用别的 profile；**TestFlight 必须用 production（store 分发）**。

---

## 4. 提交到 App Store Connect / TestFlight

用刚打好的包：

```bash
eas submit -p ios --profile production
```

或构建完成后立刻提交：

```bash
eas build -p ios --profile production --auto-submit
```

上传后 Apple 处理大约 5–15 分钟。处理完可在 App Store Connect → TestFlight 看到构建。若卡在 **Missing Compliance**，检查 `app.json` 里加密声明是否仍为 `false`。

---

## 5. 内部测试（自己人 / ASC 团队）

1. App Store Connect → 你的 App → **TestFlight**。
2. **内部测试** → 创建组（若还没有）→ 添加 **App Store Connect 团队成员** 邮箱。
3. 把构建加到该组。处理完成后团队成员在邮件里用 TestFlight 安装。

内部测试**不需要** Beta App Review，人数上限约 100（须是团队成员）。

命令行也可指定已有内部组（组名按你在 ASC 里起的）：

```bash
eas submit -p ios --profile production --groups "家人" --what-to-test "家常菜单首测：点菜与日程"
```

---

## 6. 外部测试（给朋友，推荐）

朋友**不必**加入开发者团队。

1. 先至少有一个**内部测试组**（Apple 要求）。
2. TestFlight → **外部测试** → 创建组。
3. 添加构建 → 填写：
   - **测试说明**（Beta App Description）
   - **反馈邮箱**
   - 若 App 有登录，提供测试账号（本 App 无账号体系可跳过）
4. 提交 **Beta App Review**（每个版本号的首个构建要审一次）。
5. 通过后：
   - **按邮箱邀请**朋友，或
   - 打开**公开链接**（可限制设备/系统）。

朋友 iPhone：安装系统 **TestFlight** → 打开邀请邮件或公开链接 → 安装「家常菜单」。

构建自上传起约 **90 天**过期；过期后需再打新包上传。

---

## 7. 常用检查

```bash
# 类型与 lint（提交前建议跑）
npx tsc --noEmit
npx expo lint

# 看 EAS 项目与构建
eas project:info
eas build:list -p ios
eas submit:list -p ios
```

---

## 账号批准后仍须你填写 / 准备的清单

| 项 | 说明 |
| --- | --- |
| Expo 账号 | `eas login` |
| Apple Team ID | 写入 submit 配置或交互时选择 |
| ASC API Key 或交互登录 | Issuer ID + Key ID + `.p8`，或 Apple ID |
| ASC App 记录 | 手建或首次 submit 自动建；记下 **ascAppId** |
| Bundle ID | 默认 `com.barryvv.jiachangcaidan`，须与 ASC 一致；可改 |
| 测试者邮箱 | 外部组邀请或公开链接 |
| 隐私政策 URL | 外部测试 / 正式上架时常需要，仓库里**还没有** |
| 支持网址 / 营销网址 | ASC App 信息里可选/必填项按审核要求补 |
| App 图标精修 | 已有 1024×1024 `assets/images/icon.png`；若要换品牌图，替换该文件即可 |
| 启动图 | `assets/images/splash-icon.png` + 米色底 `#F4EFE6`；可再美化 |
| 加密声明 | 已设为 false；若以后加入自研加密需改回并申报 |

本指南只覆盖到 TestFlight。正式上架 App Store 还要单独在 ASC 填元数据、截图、年龄分级并提交审核。
