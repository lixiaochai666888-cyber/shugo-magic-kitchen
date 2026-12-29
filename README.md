# 甜心魔法厨房

守护甜心主题的离线 PWA 合成小游戏，包含：

- 4×5 二合合成与 3 位客人订单
- 森林晚高峰连击与主厨合约
- 每日同锅固定种子挑战
- 小兰、美琪、丝丝、方块四位帮厨技能
- 三波深夜营业与厨房祝福组合
- 29 位角色图鉴、设置、暂停和本地存档

## 在线试玩

<https://lixiaochai666888-cyber.github.io/shugo-magic-kitchen/>

### iPhone / iPad 安装

1. 用 Safari 打开上面的链接。
2. 点击底部“分享”。
3. 选择“添加到主屏幕”。
4. 首次打开完成后，已加载的资源可离线使用。

### Android

- 可直接用浏览器打开在线版本并安装为 PWA。
- 也可以侧载 APK：`outputs/甜心魔法厨房-v1.0-Android.apk`（工作区产物）。

## 本地开发

```bash
npm install
npm run dev
npm run build
npm run test:game
npm run test:sites
```

`npm run build` 会生成带离线 Service Worker 的 `dist/client`。
