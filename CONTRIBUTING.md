# 贡献指南

感谢你对本项目的关注！我们欢迎任何形式的贡献。

## 🤝 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议，请：

1. 先搜索 [Issues](https://github.com/xiaoli20250925/n8n-learn/issues) 确保问题未被报告
2. 创建新 Issue，包含：
   - 清晰的标题
   - 详细的问题描述
   - 复现步骤（如果是 bug）
   - 预期行为和实际行为
   - 环境信息（浏览器、Node.js 版本等）

### 提交代码

1. **Fork 项目**

   点击右上角的 "Fork" 按钮

2. **克隆仓库**

   ```bash
   git clone https://github.com/你的用户名/n8n-learn.git
   cd n8n-learn
   ```

3. **创建分支**

   ```bash
   git checkout -b feature/amazing-feature
   # 或
   git checkout -b fix/bug-fix
   ```

4. **安装依赖**

   ```bash
   npm install
   ```

5. **开发和测试**

   ```bash
   npm run dev
   ```

6. **提交更改**

   ```bash
   git add .
   git commit -m "feat: 添加新功能"
   # 或
   git commit -m "fix: 修复某个问题"
   ```

   提交信息格式：
   - `feat:` 新功能
   - `fix:` 修复 bug
   - `docs:` 文档更新
   - `style:` 代码格式调整
   - `refactor:` 代码重构
   - `test:` 测试相关
   - `chore:` 构建/工具相关

7. **推送到你的仓库**

   ```bash
   git push origin feature/amazing-feature
   ```

8. **创建 Pull Request**

   - 访问你 fork 的仓库
   - 点击 "Pull Request" 按钮
   - 填写 PR 描述，包含：
     - 更改内容说明
     - 相关 Issue（如有）
     - 测试结果
     - 截图（如果是 UI 更改）

## 📝 代码规范

### JavaScript/Vue 规范

- 使用 2 空格缩进
- 使用单引号
- 组件名使用 PascalCase
- 文件名使用 kebab-case
- 添加适当的注释

**示例**：

```vue
<template>
  <div class="my-component">
    <h3>{{ title }}</h3>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.my-component {
  padding: 1rem;
}
</style>
```

### Markdown 规范

- 标题使用 ATX 风格（`#`）
- 代码块指定语言
- 列表保持一致的格式
- 链接使用描述性文本

### CSS 规范

- 使用 CSS 变量
- 使用相对单位（rem、em）
- 添加注释说明复杂样式
- 遵循 BEM 命名规范（可选）

## 🎯 开发流程

### 添加新文章

1. 在 `docs/posts/` 创建 Markdown 文件
2. 在 `docs/.vitepress/config.js` 添加导航
3. 使用 `<ArticleContent>` 组件保护付费内容
4. 添加相关图片到 `docs/public/images/`
5. 测试验证码和评论功能

### 添加新组件

1. 在 `docs/.vitepress/components/` 创建组件
2. 在 `docs/.vitepress/theme/index.js` 注册
3. 添加样式到组件或 `custom.css`
4. 编写组件文档
5. 在文章中使用和测试

### 修改样式

1. 编辑 `docs/.vitepress/theme/custom.css`
2. 使用 CSS 变量保持一致性
3. 测试深色模式
4. 测试响应式布局

### 添加 API 端点

1. 在 `server/index.js` 添加路由
2. 实现业务逻辑
3. 更新数据结构（如需要）
4. 测试 API
5. 更新文档

## 🧪 测试

### 本地测试

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run docs:build

# 预览生产版本
npm run docs:preview

# 测试 API
./test-api.sh
```

### 测试清单

- [ ] 功能正常工作
- [ ] 无控制台错误
- [ ] 响应式布局正常
- [ ] 深色模式正常
- [ ] 构建成功
- [ ] 无死链接

## 📚 文档

如果你的更改涉及用户可见的功能，请更新相关文档：

- `README.md` - 项目介绍
- `USAGE.md` - 使用指南
- `DEVELOPMENT.md` - 开发文档
- `QUICKSTART.md` - 快速开始

## 🎨 设计指南

### UI 设计原则

- 简洁明了
- 一致性
- 可访问性
- 响应式

### 颜色使用

- 品牌色：`#6366f1` (Indigo)
- 强调色：`#ec4899` (Pink)
- 成功：`#10b981` (Green)
- 警告：`#f59e0b` (Amber)
- 错误：`#ef4444` (Red)

### 间距规范

- 小：0.5rem (8px)
- 中：1rem (16px)
- 大：1.5rem (24px)
- 超大：2rem (32px)

### 圆角规范

- 小：0.25rem (4px)
- 中：0.5rem (8px)
- 大：0.75rem (12px)
- 超大：1rem (16px)

## ❓ 问题和建议

### 在哪里寻求帮助？

- 查看 [文档](USAGE.md)
- 搜索 [Issues](https://github.com/xiaoli20250925/n8n-learn/issues)
- 创建新 Issue

### 讨论新功能

在实现大功能前，建议先：

1. 创建 Issue 讨论
2. 等待维护者反馈
3. 达成共识后再开始开发

## 🏆 贡献者

感谢所有贡献者！

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- 贡献者列表将在这里显示 -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

## 📄 许可证

通过贡献代码，你同意你的贡献将在 [MIT License](LICENSE) 下授权。

## 💬 行为准则

### 我们的承诺

为了营造开放和友好的环境，我们承诺：

- 尊重不同观点
- 接受建设性批评
- 关注对社区最有利的事情
- 对其他社区成员表示同理心

### 不可接受的行为

- 使用性化的语言或图像
- 挑衅、侮辱或贬低性评论
- 公开或私下骚扰
- 未经许可发布他人隐私信息
- 其他不道德或不专业的行为

## 🙏 感谢

感谢你花时间为本项目做出贡献！

每一个贡献，无论大小，都让这个项目变得更好。

---

**祝编码愉快！** 💻✨
