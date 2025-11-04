# n8n 学习教程

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-brightgreen.svg)](https://vitepress.dev/)
[![Vue](https://img.shields.io/badge/Vue-3.5-blue.svg)](https://vuejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/xiaoli20250925/n8n-learn/pulls)

一个基于 VitePress 的 n8n 学习教程网站，支持文章发布、微信公众号验证码、邮箱登录、文章评论等功能。

> 📖 **[查看快速开始指南](QUICKSTART.md)** | 📚 **[使用文档](USAGE.md)** | 🛠️ **[开发指南](DEVELOPMENT.md)**

## ✨ 特性

- 📚 **系统化教程**：从入门到高级的完整学习路径
- 🔐 **验证码功能**：关注公众号获取验证码解锁完整内容
- 👤 **用户登录**：支持邮箱登录注册
- 💬 **评论系统**：支持文章留言和互动
- 🎨 **现代化UI**：参考 nof1.ai 的设计风格
- 📱 **响应式设计**：完美支持移动端
- 🌗 **深色模式**：支持浅色/深色主题切换

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

启动开发服务器和 API 服务：

```bash
npm run dev
```

或分别启动：

```bash
# 启动 API 服务器（端口 3001）
npm run server

# 启动 VitePress 开发服务器（端口 5173）
npm run docs:dev
```

### 构建生产版本

```bash
npm run docs:build
```

### 预览生产版本

```bash
npm run docs:preview
```

## 📁 项目结构

```
.
├── docs/                          # VitePress 文档目录
│   ├── .vitepress/
│   │   ├── components/           # Vue 组件
│   │   │   ├── ArticleContent.vue    # 文章内容组件（验证码）
│   │   │   ├── LoginModal.vue        # 登录模态框
│   │   │   └── CommentSection.vue    # 评论区组件
│   │   ├── composables/          # 可组合函数
│   │   │   ├── useAuth.js           # 认证逻辑
│   │   │   └── useCaptcha.js        # 验证码逻辑
│   │   ├── theme/                # 主题配置
│   │   │   ├── index.js             # 主题入口
│   │   │   ├── Layout.vue           # 自定义布局
│   │   │   └── custom.css           # 自定义样式
│   │   └── config.js             # VitePress 配置
│   ├── posts/                    # 文章目录
│   │   ├── n8n-intro.md             # n8n 介绍
│   │   ├── quick-start.md           # 快速开始
│   │   ├── workflow-design.md       # 工作流设计
│   │   └── advanced-tips.md         # 高级技巧
│   ├── public/                   # 静态资源
│   │   ├── images/                  # 图片
│   │   └── api/                     # 静态 API 文件
│   ├── index.md                  # 首页
│   └── about.md                  # 关于页面
├── server/                       # API 服务器
│   ├── index.js                     # Express 服务器
│   └── db.json                      # 简易数据库（自动生成）
├── package.json                  # 项目配置
└── README.md                     # 项目说明
```

## 🎯 核心功能

### 1. 验证码功能

在文章中使用 `<ArticleContent>` 组件实现验证码保护：

```markdown
<ArticleContent>

<template #free>
这部分内容免费可见
</template>

<template #premium>
这部分内容需要验证码才能查看
</template>

</ArticleContent>
```

**有效验证码**：`n8n2024`、`auto2024`、`workflow`、`n8n`

### 2. 用户登录

- 支持邮箱注册和登录
- 数据存储在 `server/db.json` 中
- 使用 localStorage 保持登录状态

### 3. 评论系统

- 登录后可以发表评论
- 支持点赞功能
- 实时加载和显示评论

### 4. 样式主题

参考 nof1.ai 设计，包含：
- 渐变色标题
- 卡片式布局
- 平滑过渡动画
- 响应式设计

## 🛠️ 技术栈

- **框架**：[VitePress](https://vitepress.dev/)
- **前端**：Vue 3 + VueUse
- **后端**：Express.js
- **样式**：CSS Variables + Custom CSS
- **数据存储**：JSON 文件（简易演示）

## 📝 添加新文章

1. 在 `docs/posts/` 目录下创建新的 Markdown 文件
2. 在 `docs/.vitepress/config.js` 的 sidebar 中添加链接
3. 使用 `<ArticleContent>` 组件包裹需要验证码保护的内容

示例：

```markdown
# 文章标题

## 简介

这是免费内容...

<ArticleContent>

<template #free>
免费部分内容
</template>

<template #premium>
需要验证码的完整内容
</template>

</ArticleContent>
```

## 🔧 配置说明

### API 端口

默认 API 服务器运行在 `http://localhost:3001`

如需修改，请同时更新：
- `server/index.js` 中的 `PORT` 变量
- `docs/.vitepress/config.js` 中的代理配置

### 验证码

在 `server/index.js` 中的 `VALID_CAPTCHA_CODES` 数组修改有效验证码：

```javascript
const VALID_CAPTCHA_CODES = ['n8n2024', 'auto2024', 'workflow', 'n8n']
```

## 🎨 自定义样式

主题样式在 `docs/.vitepress/theme/custom.css` 中定义。

主要 CSS 变量：

```css
:root {
  --vp-c-brand: #6366f1;           /* 品牌主色 */
  --vp-c-brand-light: #818cf8;     /* 品牌浅色 */
  --vp-c-brand-dark: #4f46e5;      /* 品牌深色 */
}
```

## 📱 响应式设计

网站完全响应式，在移动设备上也有良好的体验。

## 🚧 后续改进

- [ ] 接入真实的微信公众号 API
- [ ] 使用真实数据库（MongoDB/PostgreSQL）
- [ ] 添加图片上传功能
- [ ] 实现评论回复功能
- [ ] 添加文章搜索功能
- [ ] 集成分析工具
- [ ] 添加 RSS 订阅
- [ ] SEO 优化

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

- GitHub: [xiaoli20250925/n8n-learn](https://github.com/xiaoli20250925/n8n-learn)
- 微信公众号: n8n学习

---

**Happy Learning!** 🎉
