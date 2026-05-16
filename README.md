# STM32F4 USB CDC 生成器

本项目是一个基于 Web 的 STM32F4 系列 MCU 固件生成工具。用户可以通过可视化界面配置 USB 参数（VID/PID、具体型号等），一键生成完整的 USB 虚拟串口 (CDC) 驱动代码及 `.ioc` 配置文件。

## 🛠 技术栈
- **Frontend**: React 18 + Vite + Tailwind CSS + Framer Motion
- **Backend**: Spring Boot 3.2 + JPA + MySQL 8.0
- **DevOps**: Docker + Docker Compose

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在项目根目录执行：
   ```bash
   docker compose up --build
   ```
3. 等待容器启动完成。

## 🔗 服务地址 (Services)
- **前端页面**: [http://localhost:3207](http://localhost:3207)
- **后端接口**: [http://localhost:8207](http://localhost:8207)
- **数据库**: `localhost:3306` (用户: `root`, 密码: `root`)

## 🧪 验证流程 (Verification)
1. 访问 [http://localhost:3207](http://localhost:3207)。
2. 在左侧表单输入项目名称（如 `TestUSB`）并点击“生成代码”。
3. 观察页面右侧是否显示生成的 `main.c`、`usbd_cdc_if.c` 和 `.ioc` 文件。
4. 在左侧生成记录中点击删除按钮，验证弹出的“现代化删除确认框”是否正常工作。
5. 刷新页面，验证生成的记录是否持久化存储。

---
## 🐳 Docker 镜像说明
项目使用官方多阶段构建优化，镜像体积小、启动快，且配置了 Maven 阿里云镜像和 npm 淘宝镜像加速。
