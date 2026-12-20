# RMUC 2027 机甲对抗模拟器

单机练习机器人操控，与队友在局域网对战，赛后切换第一人称和导播视角复盘。

[宣传主页](https://pnx-hkustgz.github.io/rmuc-simulation-releases/) · [观看 60 秒实机剪辑](https://pnx-hkustgz.github.io/rmuc-simulation-releases/media/trailer.mp4?v=218) · [全部版本](https://github.com/PnX-HKUSTGZ/rmuc-simulation-releases/releases)

## 下载与运行

| 平台 | v0.1.228 完整包 | 图形环境 |
| --- | --- | --- |
| Windows 11 x64 | [下载 ZIP · 310 MiB](https://github.com/PnX-HKUSTGZ/rmuc-simulation-releases/releases/download/v0.1.228/RMUC2027-Windows-x64.zip) | Direct3D 11 |
| Ubuntu 24.04 x86-64 | [下载 tar.gz · 347 MiB](https://github.com/PnX-HKUSTGZ/rmuc-simulation-releases/releases/download/v0.1.228/RMUC2027-Linux-x64.tar.gz) | OpenGL 驱动 |

包内已包含客户端、裁判、运行库和赛场资源。请完整解压，保留 `runtime` 目录和 `.pck` 文件。[SHA-256 校验值](https://github.com/PnX-HKUSTGZ/rmuc-simulation-releases/releases/download/v0.1.228/SHA256SUMS.txt)

**Windows** 右键压缩包，选择「全部解压」，打开 `RMUC2027-Windows-x64`，双击 `RMUC2027.exe`。

**Linux** 在下载目录打开终端，执行

```bash
tar -xzf RMUC2027-Linux-x64.tar.gz
cd RMUC2027-Linux-x64
./RMUC2027
```

## 开始比赛

- **单机训练**　选择席位，点击「开始训练」，单击画面捕获鼠标。WASD 移动，右键锁定，左键点射或长按连射，按住左右键自动择机开火。Esc 释放鼠标，F10 返回大厅。
- **局域网比赛**　房主创建房间并允许局域网访问所选 UDP 端口（默认 17862）。队友选择「加入房间」，输入房主的局域网 IP、端口和房间码，选择不同席位后开赛。
- **录像回放**　默认自动录制。在大厅打开回放，拖动时间轴或切换视角。可在设置中调整自动录制、画质、帧率和鼠标灵敏度。

本项目由 PnX 团队独立开发，属于非官方模拟器。宣传片取自第 218 场普通局，24 个双视角比赛瞬间取自第 223 场普通局（87/87 项验收通过），其中小陀螺对打双方各 4 发全部命中。
