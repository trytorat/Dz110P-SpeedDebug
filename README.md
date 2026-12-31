# Dz110P速度调试

！！目前不支持仪表控制器1.7.11 刷了固件后会回退到1.6.3！！

项目使用DeepSeek1214 网页改自<https://github.com/yangslhappy/NinebotDebug-web>

> **Dz110P / Dz110P Mk2固件刷写工具**：一个跑在浏览器里的固件刷写工具，基于 Web Bluetooth，无需安装 App。
> BLE 通信全部在本地完成，不上传任何车辆数据。

<p>
  <a href="https://dz110p.surge.sh">
    <img alt="在线使用" src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E4%BD%BF%E7%94%A8-dz110p.surge.sh-2ee08a?style=for-the-badge">
  </a>
  <a href="https://github.com/trytorat/Dz110P-SpeedDebug/releases/tag/v1.6.3">
    <img alt="release" src="https://img.shields.io/badge/release-v1.6.3-2ee08a?style=flat-square">
  </a>
  <img alt="version" src="https://img.shields.io/badge/version-1.6.3-2ee08a?style=flat-square">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square">
  <img alt="vue" src="https://img.shields.io/badge/Vue-3-42b883?style=flat-square">
  <img alt="typescript" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square">
</p>

- **在线使用：** <https://dz110p.surge.sh>
- **源码仓库：** <https://github.com/trytorat/Dz110P-SpeedDebug>
- **固件发布：** <https://github.com/trytorat/Dz110P-SpeedDebug/releases/tag/v1.6.3>
- **感谢原网页项目：** <https://github.com/yangslhappy/NinebotDebug-web>
- **我的 GitHub：** <https://github.com/trytorat>

- 安卓 Chrome / 桌面 Chrome、Edge 直接打开
- iOS 需支持 Web Bluetooth 的浏览器（推荐 **Bluefy**），页面内已有引导与 App Store 链接

<p align="center">
  <img src="docs/screenshot-firmware.png" width="420" alt="Dz110P / Dz110P Mk2 固件方案">
</p>

---

## 声明

- 本网页是由 <https://github.com/yangslhappy/NinebotDebug-web> 修改而来的版本，感谢原网页项目的开源分享。
- 固件请在 GitHub **Releases** 页面下载：<https://github.com/trytorat/Dz110P-SpeedDebug/releases>。
- 如果网页刷不进去，请使用「九号调试」App 连接车辆，选择 **DIS** 刷入固件。

---

## 功能

| 模块 | 说明 |
|---|---|
| **连接车辆** | 扫描 / 系统选择器，默认只显示 Dz110P / Dz110P Mk2（`N4DE` / `N4DG` / `N4DI`）SN 前缀的设备；支持直连上次设备 |
| **认证与配对** | Encryption2 认证；首次用「临时配对」在车上按确认键，密钥存本机浏览器，之后免按键 |
| **固件方案** | Dz110P / Dz110P Mk2 共用原厂固件 v1.6.3 / 解速固件 v1.6.3，内置在网站中，加载后校验 SHA-256；DIS 板卡 |
| **刷写** | 二次确认 + 10 秒倒计时，显示实时进度与中断提示 |
| **日志** | 分级着色、自动跟随滚动、一键清空；可选抓取原始 BLE 收发（排查配对用） |
| **其他** | 深浅双主题（跟随系统）、PWA 可添加到桌面、协议自检、风险提示闸门 |

---

## 支持的车型与固件

| 项目 | 内容 |
|---|---|
| 支持车型 | 九号 Dz110P、Dz110P Mk2（共用同一套固件） |
| SN 前缀 | `N4DE`、`N4DG`（Dz110P）、`N4DI`（Dz110P Mk2） |
| 板卡 | DIS |
| 当前固件版本 | **v1.6.3** |

### GitHub Releases 下载（v1.6.3）

| 固件文件 | 说明 | 大小 | SHA-256 |
|---|---|---|---|
| [`Dz110P_Mk2_1.6.3_Original.bin`](https://github.com/trytorat/Dz110P-SpeedDebug/releases/download/v1.6.3/Dz110P_Mk2_1.6.3_Original.bin) | 原厂固件 v1.6.3 | 196,616 字节 | `8845ef40f016408ba3e140c18acafbba9207c373a7acbdf8e18c5b6473c773f5` |
| [`Dz110P_Mk2_1.6.3_Speed.bin`](https://github.com/trytorat/Dz110P-SpeedDebug/releases/download/v1.6.3/Dz110P_Mk2_1.6.3_Speed.bin) | 解速固件 v1.6.3 | 157,616 字节 | `85c8eae6489ac711ea7064a865c719cb6536b1be15875b91b47a4b840ad04920` |

### 仓库中的位置

- `public/firmware/`：网站**当前使用**的内置固件（1.6.3），构建时原样复制到 `dist/firmware/`，由网页从同源路径加载并校验大小和 SHA-256。
- `firmware/`：原固件仓库的说明文档与旧版固件文件，归档保留。
- GitHub Releases：发布 v1.6.3 的两个固件包，推荐直接从这里下载，链接见上表。

> 固件与车型不匹配可能导致仪表黑屏、车辆无法上电，写入前请确认车辆为 Dz110P 或 Dz110P Mk2，并先了解如何用原厂固件回刷。刷固件有风险，后果由使用者自行承担。

---

## 使用流程

```
① 仪表通电（车辆静止、撑好脚撑）
② 点「连接车辆」→ 系统选择器里选广播名 = 车辆 SN 的设备（N4DE、N4DG 或 N4DI 开头，14 位）
③ 连接后自动读身份（0x5B），显示 SN 与车型
④ 首次使用：点「临时配对认证」→ 仪表闪灯 / 响提示 → 60 秒内按车上确认键
   以后重连：直接点「用已保存密钥认证」，免按键
⑤ 认证通过后选择「原厂固件 v1.6.3」或「解速固件 v1.6.3」→ 点刷写 → 阅读风险提示并确认
```

配对细节与排障见页面内「配对步骤说明」。刷写全程请保持车辆通电，不要锁车、断电、锁屏、退出页面或离开蓝牙范围。

---

## 本地开发

```powershell
# 环境：Node 20+ / pnpm 8+
pnpm install
pnpm dev        # https://localhost:5173（自签证书，手机可访问）
pnpm test       # 11 项单元测试（协议 + 移植版一致性）
pnpm build      # vue-tsc 类型检查 + 打包到 dist/
pnpm preview    # 预览构建产物 https://localhost:4173
```

> **为什么 dev 是 HTTPS**：Web Bluetooth 要求安全上下文。手机通过局域网 IP 访问时只有 HTTPS 才算安全上下文；自签证书首次需在浏览器点「高级 → 继续前往」。

---

## 项目结构

```
src/
├─ protocol/
│  ├─ vendor/          # 上游 BLE 协议的逐字节移植（client / encryption2 / crypto / constants / bytes）
│  ├─ frame.ts         # 帧构造与切帧（链路长度 = LEN + 13）
│  ├─ encryption2.ts   # Encryption2 认证
│  ├─ constants.ts     # UUID / 模块号 / 命令码
│  └─ types.ts
├─ composables/        # useClient（状态映射）、useTheme、usePwa、useToast
├─ data/               # 车型、SN 前缀、固件清单与中文名（Dz110P / Dz110P Mk2 共用）
├─ services/           # 固件同源加载与 SHA-256 校验、本地存储、协议自检
├─ components/         # RiskDialog（通用二次确认弹窗）
├─ pages/MainPage.vue  # 单页：连接 → 固件 → 日志 → 关于
├─ styles/             # base.css（主题令牌）+ sections.css（分区组件）
└─ core/               # AES-128 / SHA-1 / SHA-256 / 字节工具
public/
├─ firmware/           # Dz110P_Mk2_1.6.3_Original.bin / Dz110P_Mk2_1.6.3_Speed.bin
├─ sw.js               # Service Worker（Bluefy 等 WebView 自动跳过）
├─ manifest.webmanifest
├─ icons/
└─ diag.html           # 纯静态环境自检页，排查加载/蓝牙问题
docs/
└─ screenshot-firmware.png
firmware/              # 旧版固件文件与原固件说明（归档）
```

---

## 协议要点（读代码前先看这段）

- **帧格式**：`5A A5 | LEN | DST | SRC | CMD | INDEX | DATA…`
  - 明文长度 = `LEN + 7`，**链路长度 = `LEN + 13`**（含 4 字节 MAC + 2 字节计数器）
  - 这一条写错会导致「车能连上但读不到身份」，是本项目踩过的最大坑
- **Encryption2**
  - 初始 mask = `AES128(SHA1(广播名前 16 字节 ‖ APK_CONSTANT)[:16], APK_CONSTANT)`
  - 会话密钥 = `SHA1(password16 ‖ authParam16)[:16]`，CTR 模式 + 4 字节 MAC
  - 广播名就是密钥来源：**选错设备必然认证失败**
- **时序**：无应答写后需 8ms 间隔；写入必须串行；收到帧后要同步本地 counter

---

## 免责声明

- 本工具会通过 BLE **写入固件**，属于对车辆的实质性修改。
- 写错车型、板卡或固件，可能导致仪表黑屏、整车无法上电，需拆机或编程器恢复。
- 刷写期间请保持车辆通电，不要退出页面、关闭浏览器或离开蓝牙范围。
- 本项目按 **MIT** 许可分发，作者不对固件、车辆、数据或任何人身与财产损失负责。继续使用即表示你自愿承担全部风险。
- 请仅对自己的车辆操作。

## 鸣谢

- **[yangslhappy/NinebotDebug-web](https://github.com/yangslhappy/NinebotDebug-web)** —— 原网页项目：感谢原作者的开源分享，本站的界面实现、协议移植与刷写流程基于该项目精简和修改
- **[trytorat](https://github.com/trytorat)** —— 本站的修改与维护
- **[EVWD1337（恶世）](https://github.com/EVWD1337/NinebotDebug)** —— 上游 NinebotDebug（MIT）：本项目的 BLE 协议实现与刷写流程移植自该仓库
- **sunce66666666 / Ninebot-BFG-Calibration** —— 上游协议移植代码的参考实现之一（MIT）

## License

[MIT](LICENSE) © 2026 trytorat
