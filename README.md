# AirLink - 智能航空货运管理平台

一个高端的航空物流科技网站，采用现代化的设计和动态滚动效果。

## 功能特性

### 🎨 视觉设计
- **深色高科技风格** — 深航海蓝背景 + 青色/金色高光
- **Glassmorphism 组件** — 毛玻璃效果的卡片和面板
- **动态粒子背景** — 随滚动生成的光点粒子
- **流光线条** — SVG 动画线条和脉冲节点

### 🚀 交互动画
- **Scroll-driven Animations** — CSS/JS 实现的滚动联动效果
- **元素展开效果** — 智能货柜随滚动而展开（类似南孚官网电池拆解）
- **鼠标追踪** — 元素跟随鼠标移动
- **平滑过渡** — 所有交互都有流畅的过渡动画

### 📱 响应式设计
- 完全响应式布局
- 移动端优化
- 触摸友好的交互

### 🔧 技术栈
- **Next.js 14** — React 框架
- **TypeScript** — 类型安全
- **CSS Modules** — 组件级样式
- **Vanilla JavaScript** — 滚动动画脚本

## 页面结构

1. **Hero 页面** — 炫酷的标题 + 流线图 + CTA 按钮
2. **核心技术** — 4 个功能卡片（AI 监控、区块链、自动化、实时协作）
3. **AWB 处理流程** — 6 步自动化流程可视化
4. **智能货柜展示** — 展开式数据面板
5. **平台数据** — 统计数据卡片
6. **CTA 区域** — 行动召唤
7. **页脚** — 联系信息

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3001
```

## 生产构建

```bash
# 构建
npm run build

# 启动生产服务器
npm start
```

## 部署

该项目已配置为可直接部署到 Vercel：

1. 连接 GitHub 仓库到 Vercel
2. Vercel 会自动检测 Next.js 项目
3. 自动部署到 `https://airlink-logistics.vercel.app`

## 自定义

### 修改颜色
编辑 `app/globals.css` 中的颜色变量：
- 主色（青色）：`#00d9ff`
- 次色（金色）：`#ffd700`
- 背景（深蓝）：`#001f3f`

### 修改内容
编辑 `app/page.tsx` 中的文本内容和数据

### 添加更多效果
编辑 `public/scroll-animation.js` 添加自定义滚动效果

## 浏览器支持

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 移动浏览器（iOS Safari, Chrome Mobile）

## 许可证

MIT License

## 联系方式

- Email: contact@airlink.tech
- Website: https://airlink-logistics.vercel.app
