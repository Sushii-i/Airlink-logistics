# 快速启动指南

## 5 分钟内启动网站

### 1. 克隆或解压项目

```bash
# 如果从 GitHub 克隆
git clone https://github.com/your-username/airlink-logistics.git
cd airlink-logistics

# 或从压缩包解压
tar -xzf airlink-logistics-source.tar.gz
cd airlink-logistics
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 打开浏览器

访问 http://localhost:3001

## 完成！🎉

你现在可以看到完整的航空物流网站，包括所有的动画效果。

## 下一步

### 自定义内容

编辑 `app/page.tsx` 修改：
- 公司名称
- 功能描述
- 联系信息
- 统计数据

### 修改样式

编辑 `app/page.module.css` 和 `app/globals.css`：
- 颜色主题
- 字体大小
- 动画速度
- 间距

### 部署到网络

参考 `DEPLOYMENT.md` 文件部署到 Vercel 或 Netlify

## 常见问题

### Q: 如何修改颜色？
A: 编辑 `app/globals.css` 中的颜色变量：
- `#00d9ff` — 青色（主色）
- `#ffd700` — 金色（强调色）
- `#001f3f` — 深蓝（背景）

### Q: 如何添加更多内容？
A: 编辑 `app/page.tsx` 中的 JSX，添加新的 section

### Q: 如何加快/减慢动画？
A: 编辑 `public/scroll-animation.js` 中的动画参数

### Q: 如何在手机上预览？
A: 
1. 获取你的电脑 IP 地址（Windows: `ipconfig`, Mac/Linux: `ifconfig`）
2. 访问 `http://YOUR_IP:3001`

## 文件结构

```
airlink-logistics/
├── app/
│   ├── page.tsx           # 主页面组件
│   ├── page.module.css    # 页面样式
│   ├── layout.tsx         # 布局组件
│   └── globals.css        # 全局样式
├── public/
│   └── scroll-animation.js # 滚动动画脚本
├── package.json           # 依赖配置
├── tsconfig.json          # TypeScript 配置
├── next.config.js         # Next.js 配置
└── README.md              # 项目文档
```

## 技术栈

- **Next.js 14** — React 框架
- **TypeScript** — 类型安全
- **CSS Modules** — 组件级样式
- **Vanilla JS** — 动画脚本

## 性能

- 首屏加载时间：< 2s
- Lighthouse 评分：90+
- 完全响应式设计

## 支持

如有问题，请查看：
- README.md — 项目概览
- DEPLOYMENT.md — 部署指南
- Next.js 文档 — https://nextjs.org/docs

祝你使用愉快！✈️
