# 部署指南

## 方案 1: Vercel（推荐）

Vercel 是 Next.js 的官方部署平台，提供最佳性能和开发体验。

### 步骤：

1. **创建 GitHub 仓库**
   ```bash
   git remote add origin https://github.com/your-username/airlink-logistics.git
   git branch -M main
   git push -u origin main
   ```

2. **连接 Vercel**
   - 访问 https://vercel.com
   - 点击 "Import Project"
   - 选择你的 GitHub 仓库
   - Vercel 会自动检测 Next.js 配置
   - 点击 "Deploy"

3. **自动部署**
   - 每次 push 到 main 分支时自动部署
   - 获得类似 `https://airlink-logistics.vercel.app` 的 URL

## 方案 2: Netlify

Netlify 也支持 Next.js 部署。

### 步骤：

1. **构建项目**
   ```bash
   npm run build
   ```

2. **连接 Netlify**
   - 访问 https://netlify.com
   - 点击 "Add new site"
   - 选择 "Import an existing project"
   - 连接 GitHub
   - 配置构建设置：
     - Build command: `npm run build`
     - Publish directory: `.next`
   - 部署

## 方案 3: Docker + 云服务器

适合需要更多控制的场景。

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY .next ./.next
COPY public ./public

EXPOSE 3000

CMD ["npm", "start"]
```

### 构建和运行

```bash
# 构建镜像
docker build -t airlink-logistics .

# 运行容器
docker run -p 3000:3000 airlink-logistics
```

## 环境变量

如果需要环境变量，在部署平台中设置：

- `NEXT_PUBLIC_SITE_URL` - 网站 URL（可选）

## 性能优化

### 已包含的优化：

- ✅ Next.js 自动代码分割
- ✅ 图片优化（使用 Next.js Image）
- ✅ CSS 压缩
- ✅ JavaScript 压缩
- ✅ 缓存策略

### 进一步优化：

1. **CDN 配置**
   - Vercel 自动使用全球 CDN
   - 可配置缓存头

2. **图片优化**
   - 使用 WebP 格式
   - 响应式图片

3. **监控**
   - 使用 Vercel Analytics
   - 监控 Core Web Vitals

## 故障排除

### 构建失败

```bash
# 清除缓存
rm -rf .next node_modules

# 重新安装
npm install

# 测试构建
npm run build
```

### 部署后页面空白

- 检查浏览器控制台错误
- 确保所有环境变量已设置
- 检查 `public/scroll-animation.js` 是否正确加载

### 性能问题

- 检查 Vercel Analytics
- 优化图片大小
- 减少第三方脚本

## 自定义域名

### Vercel

1. 在 Vercel 项目设置中
2. 进入 "Domains"
3. 添加你的域名
4. 按照说明配置 DNS

### Netlify

1. 在 Netlify 项目设置中
2. 进入 "Domain management"
3. 添加自定义域名
4. 配置 DNS 记录

## 监控和日志

### Vercel

- 访问 https://vercel.com/dashboard
- 查看部署历史
- 实时日志

### Netlify

- 访问 https://app.netlify.com
- 查看部署日志
- 实时监控

## 更新和维护

### 更新依赖

```bash
npm update
npm audit fix
```

### 部署更新

```bash
git add .
git commit -m "Update dependencies"
git push origin main
```

平台会自动检测更改并重新部署。

## 成本

- **Vercel** — 免费计划包括无限部署和带宽
- **Netlify** — 免费计划包括 100GB 带宽/月
- **Docker** — 取决于云服务器选择

## 支持

- Vercel 文档：https://vercel.com/docs
- Netlify 文档：https://docs.netlify.com
- Next.js 文档：https://nextjs.org/docs
