# 更新日志

## v1.6.3

基于原网页项目 [yangslhappy/NinebotDebug-web](https://github.com/yangslhappy/NinebotDebug-web) 精简、修改并发布 1.6.3 版本：

- 站点更名为 **Dz110P速度调试**，页头副标题改为 **Dz110P / Dz110P Mk2固件刷写工具**；网页标题、PWA 名称、启动日志、README 同步更新
- 支持 **Dz110P（SN 前缀 `N4DE`、`N4DG`）** 与 **Dz110P Mk2（SN 前缀 `N4DI`）** 两个车型，共用同一套固件方案；浏览器扫描 / 选择器同时按 `N4DE`、`N4DG`、`N4DI` 前缀过滤设备
- 内置两份 Dz110P / Dz110P Mk2 共用 1.6.3 固件：原厂固件（`Dz110P_Mk2_1.6.3_Original.bin`）与解速固件（`Dz110P_Mk2_1.6.3_Speed.bin`）
- 固件只从本站同源路径加载，刷写前校验文件大小与 SHA-256
- 删除电池容量（BFG）、灯条颜色、调试台（寄存器读取 / 手工发帧）三个模块及其协议方法、样式、备份存储和旧截图
- 关于页与首次风险提示新增对原网页项目和维护者 [trytorat](https://github.com/trytorat) 的致谢
- 重写 README，补充在线地址、内置固件哈希、本地开发与部署说明
- 站点版本号统一为 **1.6.3**，GitHub 仓库迁移至 [trytorat/Dz110P-SpeedDebug](https://github.com/trytorat/Dz110P-SpeedDebug)
