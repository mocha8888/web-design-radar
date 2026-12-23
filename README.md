# Web Design Radar · 网页设计雷达

个人每日使用的静态网页设计情报站，使用 **Vite + React + TypeScript + Tailwind CSS** 构建，零后端、零付费 API、零密钥配置。

界面为简体中文，文章标题、仓库名与技术术语保留英文。

## 8 大核心板块
1. **News（前沿资讯）**：自动抓取 Smashing Magazine、CSS-Tricks、Codrops、web.dev 的 RSS 文章
2. **Frontier Tech（前沿技术）**：WebGPU、Three.js、GSAP、View Transitions API、Scroll-driven Animations 等技术卡片与官方文档
3. **Immersive Websites（沉浸式网站）**：3D / 滚动交互标杆案例、视觉拆解、推测技术栈与原创设计复刻提示词
4. **References（灵感参考）**：Awwwards、Godly、Mobbin、siteinspire 等精选导航
5. **Design Language（设计语言）**：Bento、Glassmorphism、Neo-Brutalism、Editorial Minimalism、Swiss Grid、Dark Spatial / Aurora（内置纯 CSS 实时视觉演示 + 可复制提示词）
6. **Code Language（代码语言）**：HTML、CSS、JavaScript、TypeScript、GLSL 角色说明、AI 协作建议与免费学习路径
7. **GitHub（开源雷达）**：通过 GitHub API 自动追踪 Web Design 与 AI Agent Skills 热门仓库（展示 Stars、更新时间与 License）
8. **Prompt Library（提示词库）**：支持筛选、搜索、新增、编辑、删除与一键复制

## 常用本地命令

```bash
# 1. 安装依赖（首次使用）
npm install

# 2. 启动本地预览
npm run dev

# 3. 手动抓取最新 RSS 与 GitHub 数据
npm run fetch-data

# 4. 校验所有精选链接与 RSS 源连通性
npm run verify-links

# 5. 本地生产打包测试
npm run build
npm run preview
```

## 容错与数据备份
- **数据源容错**：[scripts/fetch-data.mjs](scripts/fetch-data.mjs) 按来源逐个抓取；如果某个 RSS 或 GitHub 查询失败，自动保留上次成功抓取的数据并继续执行，不会清空页面。
- **个人数据备份**：收藏、个人笔记和自定义提示词保存在浏览器 `localStorage`，随时可点击右上角「备份 / 导入」导出或恢复 `.json` 文件。

## 部署到 GitHub Pages（每日自动更新）

项目已内置自动化工作流 [.github/workflows/daily-deploy.yml](.github/workflows/daily-deploy.yml)，**无需配置任何 API Key 或 Secret**：

1. 在 GitHub 上新建一个公开仓库（例如 `web-design-radar`，不需要勾选 README）。
2. 在本地项目目录推送代码到 `main` 分支：
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial commit: Web Design Radar"
   git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
   git push -u origin main
   ```
3. 打开你的 GitHub 仓库网页，按以下两步开启自动化部署：
   - **开启 Pages**：进入 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
   - **确认写回权限**：进入 **Settings → Actions → General → Workflow permissions**，确认勾选 **Read and write permissions**（用于把每天抓取的新 JSON 存回仓库作为容错基准），点击 Save。
4. 进入仓库顶部的 **Actions** 页面，点击左侧 **Daily Data Update & Deploy to GitHub Pages** → 点击右侧 **Run workflow** 即可立刻测试一次完整抓取 + 构建 + 上线。
5. 部署成功后（约 1~2 分钟），在 **Actions** 页面的 `deploy` 步骤下方即可看到你的线上网址（`https://<你的用户名>.github.io/<你的仓库名>/`），此后每天北京时间早上 08:00 会自动更新！
