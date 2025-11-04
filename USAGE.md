# 使用指南

这是一份完整的使用指南，帮助你快速上手 n8n 学习教程网站。

## 🚀 快速启动

### 方式 1：使用启动脚本（推荐）

```bash
./start-dev.sh
```

这会同时启动 API 服务器和 VitePress 开发服务器。

### 方式 2：分别启动

**终端 1 - 启动 API 服务器：**
```bash
npm run server
```

**终端 2 - 启动 VitePress：**
```bash
npm run docs:dev
```

### 方式 3：一键启动

```bash
npm run dev
```

## 📖 功能使用

### 1. 浏览文章

启动后访问 http://localhost:5173

- **首页**：展示网站介绍和功能特性
- **教程**：点击导航栏的"教程"查看文章列表
- **关于**：了解网站信息和联系方式

### 2. 验证码功能

某些文章的完整内容需要验证码才能查看。

**使用步骤：**

1. 打开任意教程文章（如 n8n 介绍）
2. 向下滚动到需要验证码的部分
3. 在输入框中输入验证码
4. 点击"验证"按钮

**测试验证码（4选1）：**
- `n8n2024`
- `auto2024`
- `workflow`
- `n8n`

**验证成功后：**
- 完整内容会立即显示
- 验证状态会保存在浏览器中
- 下次访问无需重新验证

### 3. 用户登录

点击顶部的"立即登录"按钮或文章下方的登录提示。

**注册新用户：**
1. 点击"立即注册"
2. 输入邮箱和密码
3. 点击"注册"
4. 注册成功后自动切换到登录界面

**登录：**
1. 输入已注册的邮箱和密码
2. 点击"登录"
3. 登录成功后可以发表评论

**测试账号：**
你可以创建任意测试账号，如：
- 邮箱：test@example.com
- 密码：123456

### 4. 评论功能

**发表评论：**
1. 确保已登录
2. 滚动到文章底部
3. 在评论框中输入内容
4. 点击"发表评论"

**点赞评论：**
点击评论下方的 👍 按钮

**查看评论：**
所有评论按时间倒序显示

### 5. 搜索功能

点击导航栏的搜索图标（🔍）：
- 输入关键词搜索文章
- 支持标题和内容搜索
- 实时显示搜索结果

### 6. 深色模式

点击导航栏的主题切换按钮切换深色/浅色模式。

## 📝 内容管理

### 添加新文章

1. 在 `docs/posts/` 目录创建 Markdown 文件

```bash
touch docs/posts/my-new-article.md
```

2. 编写文章内容：

```markdown
# 文章标题

文章简介...

## 章节 1

内容...

<ArticleContent>

<template #free>
免费可见的内容
</template>

<template #premium>
需要验证码的内容
</template>

</ArticleContent>

## 总结

总结内容...
```

3. 更新导航配置 `docs/.vitepress/config.js`：

```javascript
sidebar: {
  '/posts/': [
    {
      text: 'n8n 入门',
      items: [
        { text: 'n8n 介绍', link: '/posts/n8n-intro' },
        { text: '快速开始', link: '/posts/quick-start' },
        { text: '我的新文章', link: '/posts/my-new-article' }, // 新增
      ]
    }
  ]
}
```

4. 保存后自动刷新，可以立即看到新文章

### 使用验证码保护

在文章中使用 `<ArticleContent>` 组件：

```markdown
<ArticleContent 
  wechatPublicAccount="你的公众号名称"
  captchaKeyword="关键词"
  qrCodeUrl="/images/your-qr-code.png"
>

<template #free>
这部分所有人都能看到
</template>

<template #premium>
这部分需要验证码才能看到
</template>

</ArticleContent>
```

**参数说明：**
- `wechatPublicAccount`: 公众号名称（可选）
- `captchaKeyword`: 回复的关键词（可选）
- `qrCodeUrl`: 二维码图片路径（可选）

### 添加图片

1. 将图片放在 `docs/public/images/` 目录

```bash
cp your-image.png docs/public/images/
```

2. 在 Markdown 中引用：

```markdown
![图片描述](/images/your-image.png)
```

## 🔧 配置说明

### 修改网站标题

编辑 `docs/.vitepress/config.js`：

```javascript
export default defineConfig({
  title: '你的网站标题',
  description: '你的网站描述',
  // ...
})
```

### 修改导航栏

编辑 `docs/.vitepress/config.js`：

```javascript
nav: [
  { text: '首页', link: '/' },
  { text: '教程', link: '/posts/' },
  { text: '关于', link: '/about' },
  { text: '新栏目', link: '/new-section' }, // 新增
]
```

### 修改验证码

编辑 `server/index.js`：

```javascript
const VALID_CAPTCHA_CODES = [
  'n8n2024',
  'auto2024',
  'workflow',
  'n8n',
  'your-code' // 添加新的验证码
]
```

### 修改主题颜色

编辑 `docs/.vitepress/theme/custom.css`：

```css
:root {
  --vp-c-brand: #6366f1;        /* 改为你喜欢的颜色 */
  --vp-c-brand-light: #818cf8;
  --vp-c-brand-dark: #4f46e5;
}
```

### 修改端口

**VitePress 端口（默认 5173）：**

启动时指定：
```bash
npm run docs:dev -- --port 8080
```

**API 服务器端口（默认 3001）：**

编辑 `server/index.js`：
```javascript
const PORT = 3002 // 改为新端口
```

同时更新 `docs/.vitepress/config.js` 的代理配置：
```javascript
vite: {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3002', // 对应新端口
        changeOrigin: true
      }
    }
  }
}
```

## 🎨 自定义样式

### 修改首页

编辑 `docs/index.md`：

```markdown
---
layout: home

hero:
  name: 你的标题
  text: 副标题
  tagline: 标语
  actions:
    - theme: brand
      text: 开始使用
      link: /posts/

features:
  - icon: 🚀
    title: 特性 1
    details: 描述 1
  - icon: 💡
    title: 特性 2
    details: 描述 2
---
```

### 添加自定义组件

1. 创建组件 `docs/.vitepress/components/MyComponent.vue`

```vue
<template>
  <div class="my-component">
    <h3>{{ title }}</h3>
    <p>{{ content }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  content: String
})
</script>

<style scoped>
.my-component {
  padding: 1rem;
  background: var(--vp-c-bg-soft);
  border-radius: 0.5rem;
}
</style>
```

2. 注册组件 `docs/.vitepress/theme/index.js`

```javascript
import MyComponent from '../components/MyComponent.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('MyComponent', MyComponent)
  }
}
```

3. 使用组件

```markdown
<MyComponent title="标题" content="内容" />
```

## 📊 数据管理

### 查看用户数据

用户数据存储在 `server/db.json`：

```json
{
  "users": [
    {
      "id": "1234567890",
      "email": "test@example.com",
      "password": "123456",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "comments": [
    {
      "id": "1234567890",
      "articleId": "/posts/n8n-intro",
      "content": "很棒的文章！",
      "author": "test@example.com",
      "likes": 0,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 清空数据

删除 `server/db.json` 文件，重启服务器会自动创建空数据库。

```bash
rm server/db.json
npm run server
```

### 备份数据

```bash
cp server/db.json server/db.backup.json
```

## 🚀 部署

### 构建生产版本

```bash
npm run docs:build
```

生成的文件在 `docs/.vitepress/dist` 目录。

### 预览生产版本

```bash
npm run docs:preview
```

### 部署到 Vercel

1. 推送代码到 GitHub
2. 访问 https://vercel.com
3. 导入 GitHub 仓库
4. 配置：
   - Build Command: `npm run docs:build`
   - Output Directory: `docs/.vitepress/dist`
5. 部署

### 部署到 Netlify

1. 推送代码到 GitHub
2. 访问 https://netlify.com
3. 导入 GitHub 仓库
4. 配置：
   - Build Command: `npm run docs:build`
   - Publish Directory: `docs/.vitepress/dist`
5. 部署

**注意**：API 服务器需要单独部署到支持 Node.js 的平台。

## ❓ 常见问题

### Q: 验证码不生效？

**A:** 检查以下几点：
1. API 服务器是否运行（http://localhost:3001）
2. 验证码是否正确（区分大小写）
3. 浏览器控制台是否有错误

### Q: 评论功能不工作？

**A:** 确保：
1. 已登录
2. API 服务器正常运行
3. `server/db.json` 文件可写

### Q: 修改配置后没有生效？

**A:** 需要重启开发服务器：
1. 按 `Ctrl+C` 停止
2. 重新运行 `npm run docs:dev`

### Q: 如何修改验证码？

**A:** 编辑 `server/index.js` 中的 `VALID_CAPTCHA_CODES` 数组。

### Q: 构建失败？

**A:** 尝试：
```bash
rm -rf node_modules package-lock.json
npm install
npm run docs:build
```

### Q: 样式显示不正常？

**A:** 
1. 清除浏览器缓存
2. 检查 `docs/.vitepress/theme/custom.css` 是否有语法错误
3. 使用浏览器开发者工具检查 CSS

## 📚 学习资源

- [VitePress 官方文档](https://vitepress.dev/)
- [Vue 3 文档](https://cn.vuejs.org/)
- [n8n 官方文档](https://docs.n8n.io/)

## 💡 提示和技巧

1. **热重载**：开发模式下修改文件会自动刷新
2. **Markdown 语法**：支持 GitHub Flavored Markdown
3. **代码高亮**：支持多种语言的语法高亮
4. **响应式图片**：使用相对路径引用图片
5. **SEO 优化**：在 frontmatter 中添加 description

```markdown
---
title: 文章标题
description: 文章描述（用于 SEO）
---
```

## 🤝 获取帮助

如有问题，可以：
1. 查看本文档
2. 查看 `DEVELOPMENT.md` 开发文档
3. 查看项目 GitHub Issues
4. 联系作者

---

**祝你使用愉快！** 🎉
