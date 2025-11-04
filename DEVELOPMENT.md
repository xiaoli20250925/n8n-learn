# 开发指南

本文档提供项目的详细开发说明。

## 环境要求

- Node.js >= 16.x
- npm >= 8.x

## 项目架构

### 前端架构（VitePress + Vue 3）

```
docs/
├── .vitepress/
│   ├── config.js              # VitePress 配置
│   ├── theme/                 # 自定义主题
│   │   ├── index.js          # 主题入口
│   │   ├── Layout.vue        # 布局组件
│   │   └── custom.css        # 样式
│   ├── components/           # 全局组件
│   │   ├── ArticleContent.vue    # 验证码组件
│   │   ├── LoginModal.vue        # 登录组件
│   │   └── CommentSection.vue    # 评论组件
│   └── composables/          # 组合式函数
│       ├── useAuth.js            # 认证
│       └── useCaptcha.js         # 验证码
└── posts/                    # 文章内容
```

### 后端架构（Express.js）

```
server/
├── index.js                  # API 服务器
└── db.json                   # 数据存储（自动生成）
```

## 核心功能实现

### 1. 验证码系统

**组件**: `ArticleContent.vue`

```vue
<ArticleContent 
  wechatPublicAccount="n8n学习" 
  captchaKeyword="n8n"
  qrCodeUrl="/images/wechat-qr.png"
>
  <template #free>免费内容</template>
  <template #premium>付费内容</template>
</ArticleContent>
```

**验证流程**:
1. 用户输入验证码
2. 前端调用 `/api/verify-captcha` API
3. 服务器验证验证码
4. 验证成功后存储到 localStorage
5. 显示完整内容

**数据存储**:
```javascript
// localStorage
{
  verifiedArticles: ['/posts/n8n-intro', '/posts/quick-start']
}
```

### 2. 用户认证系统

**组件**: `LoginModal.vue`
**Composable**: `useAuth.js`

**认证流程**:

注册：
```javascript
POST /api/register
{
  email: "user@example.com",
  password: "password123"
}
```

登录：
```javascript
POST /api/login
{
  email: "user@example.com",
  password: "password123"
}

Response:
{
  success: true,
  token: "base64_token",
  user: { email: "user@example.com" }
}
```

**状态管理**:
```javascript
// localStorage
{
  user: { email: "user@example.com" },
  token: "base64_token"
}
```

### 3. 评论系统

**组件**: `CommentSection.vue`

**API 接口**:

获取评论：
```javascript
GET /api/comments?articleId=/posts/n8n-intro
```

发表评论：
```javascript
POST /api/comments
{
  articleId: "/posts/n8n-intro",
  content: "评论内容",
  author: "user@example.com"
}
```

点赞评论：
```javascript
POST /api/comments/:id/like
```

**数据结构**:
```javascript
{
  id: "1234567890",
  articleId: "/posts/n8n-intro",
  content: "这篇文章很有帮助！",
  author: "user@example.com",
  likes: 5,
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## 添加新功能

### 添加新组件

1. 在 `docs/.vitepress/components/` 创建组件文件
2. 在 `docs/.vitepress/theme/index.js` 注册组件：

```javascript
import MyComponent from '../components/MyComponent.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('MyComponent', MyComponent)
  }
}
```

3. 在 Markdown 中使用：

```markdown
<MyComponent prop="value" />
```

### 添加新 API 端点

在 `server/index.js` 中添加：

```javascript
app.post('/api/new-endpoint', (req, res) => {
  const { param } = req.body
  const db = loadDB()
  
  // 处理逻辑
  
  saveDB(db)
  
  res.json({
    success: true,
    data: result
  })
})
```

### 添加新样式

在 `docs/.vitepress/theme/custom.css` 中添加：

```css
.my-custom-class {
  /* 样式规则 */
}
```

## 样式系统

### CSS 变量

```css
:root {
  /* 品牌色 */
  --vp-c-brand: #6366f1;
  --vp-c-brand-light: #818cf8;
  --vp-c-brand-dark: #4f46e5;
  
  /* 背景色 */
  --vp-c-bg: #ffffff;
  --vp-c-bg-soft: #f9fafb;
  --vp-c-bg-mute: #f3f4f6;
  
  /* 文字色 */
  --vp-c-text-1: #213547;
  --vp-c-text-2: #476582;
  --vp-c-text-3: #90a4b7;
}
```

### 响应式断点

```css
/* 移动端 */
@media (max-width: 768px) {
  /* 样式 */
}

/* 平板 */
@media (min-width: 769px) and (max-width: 1024px) {
  /* 样式 */
}

/* 桌面端 */
@media (min-width: 1025px) {
  /* 样式 */
}
```

## 调试技巧

### 开发工具

```bash
# 查看 VitePress 日志
npm run docs:dev -- --debug

# 查看 API 服务器日志
npm run server
```

### Vue Devtools

安装 Vue Devtools 浏览器扩展来调试 Vue 组件。

### API 测试

使用 curl 或 Postman 测试 API：

```bash
# 测试验证码
curl -X POST http://localhost:3001/api/verify-captcha \
  -H "Content-Type: application/json" \
  -d '{"articleId":"/posts/n8n-intro","captchaCode":"n8n2024"}'

# 测试登录
curl -X POST http://localhost:3001/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

## 性能优化

### 1. 图片优化

- 使用 WebP 格式
- 压缩图片大小
- 使用懒加载

```markdown
![描述](/images/large-image.webp){loading=lazy}
```

### 2. 代码分割

VitePress 自动进行代码分割，无需额外配置。

### 3. 缓存策略

```javascript
// 在组件中使用缓存
const cachedData = ref(null)
const cacheTime = 60000 // 1分钟

onMounted(async () => {
  const cached = localStorage.getItem('cache-key')
  if (cached) {
    const data = JSON.parse(cached)
    if (Date.now() - data.timestamp < cacheTime) {
      cachedData.value = data.value
      return
    }
  }
  
  // 获取新数据
  const newData = await fetchData()
  localStorage.setItem('cache-key', JSON.stringify({
    value: newData,
    timestamp: Date.now()
  }))
  cachedData.value = newData
})
```

## 部署

### 构建生产版本

```bash
npm run docs:build
```

输出目录：`docs/.vitepress/dist`

### 部署到 Vercel

1. 连接 GitHub 仓库
2. 设置构建命令：`npm run docs:build`
3. 设置输出目录：`docs/.vitepress/dist`

### 部署到 Netlify

创建 `netlify.toml`：

```toml
[build]
  command = "npm run docs:build"
  publish = "docs/.vitepress/dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 部署 API 服务器

API 服务器需要单独部署到支持 Node.js 的平台：

- Railway
- Render
- Heroku
- 自有服务器

部署后更新前端配置中的 API 地址。

## 常见问题

### Q: 如何修改主题颜色？

A: 编辑 `docs/.vitepress/theme/custom.css` 中的 CSS 变量。

### Q: 如何添加新的侧边栏菜单？

A: 编辑 `docs/.vitepress/config.js` 中的 `themeConfig.sidebar`。

### Q: 验证码不生效？

A: 检查：
1. API 服务器是否运行（端口 3001）
2. 验证码是否在有效列表中
3. 浏览器控制台是否有错误

### Q: 评论功能无法使用？

A: 确保：
1. 已登录
2. API 服务器正常运行
3. `server/db.json` 文件可写

## 贡献指南

1. Fork 项目
2. 创建特性分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送到分支：`git push origin feature/amazing-feature`
5. 提交 Pull Request

## 代码规范

- 使用 2 空格缩进
- 组件名使用 PascalCase
- 文件名使用 kebab-case
- 添加适当的注释
- 遵循 Vue 3 最佳实践

## 测试

目前项目没有自动化测试，建议添加：

- 单元测试：Vitest
- E2E 测试：Playwright
- 组件测试：Vue Test Utils

## 许可证

MIT License - 详见 LICENSE 文件
