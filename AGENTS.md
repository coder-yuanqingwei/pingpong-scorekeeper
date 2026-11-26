# AGENTS.md

乒乓球计分器：Expo SDK 58（managed workflow）+ React Native 0.88 + React 19 + TypeScript strict。仅横屏，已启用 New Architecture。应用界面以中文为主（"乒乓计分器"）。

## 常用命令

- `npm start` — 清缓存启动（`expo start -c`）；`npm run android` / `npm run web` 同理。
- `npm run typecheck` — `tsc --noEmit`。**这是唯一的 lint/类型检查关口**；仓库没有 ESLint/Prettier 配置。
- `npm run test:algorithms` — 执行 `tsx test-algorithms.ts && tsx test-pingpong.ts`。这是仓库根目录下的纯断言脚本（没有 Jest/Vitest）。新增计分/赛制逻辑测试时，按同样风格扩展这两个文件即可。

## 完成前的验证

运行 `npm run typecheck`；如果改动了 `src/algorithms/` 或计分规则，还必须运行 `npm run test:algorithms`。

## 架构

- 入口：`index.ts` → `registerRootComponent(App)` → `App.tsx`（NavigationContainer：底部 Tab + 原生 Stack）。
- `src/algorithms/` — **纯 TS、零依赖的算法模块**（自带 `package.json`，`"type": "module"`），包含全部计分/赛制逻辑（`pingpong.ts`、`roundRobin.ts`、`knockout.ts`、`rotation.ts`、`groupStage.ts`、`arena.ts`、`team.ts`、`handicap.ts`）。不要引入 React/RN 依赖，否则根目录的 tsx 测试脚本会挂。
- `src/screens/MatchScreen.tsx` — 实时计分界面；规则判断委托给 `src/algorithms/pingpong.ts`。
- `src/storage.ts` — AsyncStorage 持久化。Key 带版本号（`pp_matches_v1`、`pp_tournaments_v1`、`pp_settings_v1`）；数据结构发生不兼容变化时要 bump 版本后缀。`MatchSnapshot` 是从历史记录"继续比赛"的恢复格式。
- `src/scoreThemes.ts`、`src/theme.ts` — 视觉主题；`theme.ts` 导出的 `C` 是共享色板。

## 容易踩的坑

- **Tab 路由名是中文字符串**（`首页`、`比赛活动`、`球员`、`我的`），同时充当 i18n 的 key。不要重命名或翻译路由名；只有显示文案走 `t()`。
- **i18n 是以中文原文为 key 的查表**（`src/i18n.tsx`）。`t(zh)` 查不到 key 时回退为中文，所以任何新增 UI 文案都必须加进 `EN` 字典，否则英文模式下会静默显示中文。动态文案（`第3局`、`7局4胜`）由 `PATTERNS` 正则列表处理——新增动态格式时要扩展它。界面语言和语音播报语言（`scoreVoiceLanguage`）是两个独立设置。
- **tsconfig 里的 `@/*` 路径别名实际没被使用**——babel 没有配置 module-resolver，也没有任何源码用 `@/` 导入。请使用相对路径导入。
- **自由赛制使用哨兵值**：`gamesToWin: 9999`（封顶 100 局）。要对 9999 做特殊处理，不要当成 bug 去"修复"。
- `src/voice.ts` 只为比分播放 `assets/voices/` 下的真人录音；口哨/蜂鸣/暂停等是故意静音的。音频文件只覆盖 0–30 分和 40。
- `android/` 目录由 `expo prebuild` 生成，**不提交进仓库**。CI（`.github/workflows/build-android.yml`）在推送到 `main` 时构建 debug 签名的 release APK；`eas.json` 定义了 `preview`（APK）和 `production`（AAB）两个 profile。
