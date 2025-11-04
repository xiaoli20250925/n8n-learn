# 快速开始指南

## ⚡ 5 分钟快速启动

### 1️⃣ 安装依赖

```bash
npm install
```

### 2️⃣ 启动项目

**推荐方式（自动启动前后端）：**

```bash
./start-dev.sh
```

或使用 npm 命令：

```bash
npm run dev
```

### 3️⃣ 访问网站

打开浏览器访问：http://localhost:5173

## 🎯 快速体验功能

### 体验验证码功能

1. 点击顶部导航 **"教程"**
2. 选择任意文章（如 "n8n 介绍"）
3. 向下滚动到需要验证码的部分
4. 输入验证码：**n8n2024**（或 `auto2024`, `workflow`, `n8n`）
5. 点击 **"验证"** 按钮
6. 🎉 完整内容显示！

### 体验登录功能

1. 点击右上角的 **"立即登录"** 按钮
2. 切换到 **"注册"** 标签
3. 输入邮箱：`test@example.com`
4. 输入密码：`123456`
5. 点击 **"注册"**
6. 注册成功后，使用相同账号登录

### 体验评论功能

1. 确保已登录
2. 滚动到任意文章底部
3. 在评论框输入内容
4. 点击 **"发表评论"**
5. 点击评论的 👍 按钮进行点赞

## 📚 查看示例文章

网站已包含 4 篇完整的 n8n 教程文章：

- **n8n 介绍** - 了解 n8n 基础概念
- **快速开始** - 创建第一个工作流
- **工作流设计** - 学习设计模式
- **高级技巧** - 掌握高级功能

## 🛑 停止服务

按 `Ctrl + C` 停止开发服务器

## 📖 下一步

- 阅读 [README.md](README.md) 了解项目详情
- 查看 [USAGE.md](USAGE.md) 学习详细使用方法
- 参考 [DEVELOPMENT.md](DEVELOPMENT.md) 进行开发
- 查看 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) 了解项目全貌

## 🔥 常用命令

```bash
# 开发模式（同时启动前后端）
npm run dev

# 仅启动 VitePress
npm run docs:dev

# 仅启动 API 服务器
npm run server

# 构建生产版本
npm run docs:build

# 预览生产版本
npm run docs:preview
```

## 🎨 快速定制

### 修改网站标题

编辑 `docs/.vitepress/config.js`：

```javascript
title: '你的网站名称'
```

### 添加验证码

编辑 `server/index.js`：

```javascript
const VALID_CAPTCHA_CODES = ['n8n2024', 'your-code']
```

### 修改主题颜色

编辑 `docs/.vitepress/theme/custom.css`：

```css
:root {
  --vp-c-brand: #你的颜色代码;
}
```

## ❓ 遇到问题？

### API 服务器未启动

确保运行了 `npm run server` 或 `./start-dev.sh`

### 端口被占用

- VitePress 默认端口：5173
- API 服务器默认端口：3001

如果端口被占用，可以修改配置或停止占用端口的进程。

### 依赖安装失败

尝试：

```bash
rm -rf node_modules package-lock.json
npm install
```

## 💡 小提示

- 开发模式下修改代码会自动热重载
- 验证码验证后会保存在浏览器，无需重复验证
- 用户登录状态也会保存在浏览器
- 数据存储在 `server/db.json`（自动生成）

## 🎉 开始探索吧！

现在你已经成功启动了项目，可以开始探索和学习了！

---

**祝你使用愉快！** 如有问题，请查看详细文档或提交 Issue。
