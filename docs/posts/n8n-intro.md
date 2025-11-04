# n8n 介绍

## 什么是 n8n？

n8n 是一个功能强大的工作流自动化工具，它允许你连接各种服务和应用程序，创建复杂的自动化流程。

## 为什么选择 n8n？

<ArticleContent>

<template #free>

### 主要特点

1. **开源免费** - n8n 是开源项目，可以免费使用
2. **可视化编辑** - 通过拖拽节点的方式创建工作流
3. **丰富的集成** - 支持 300+ 种应用和服务
4. **灵活部署** - 支持本地部署和云端部署

### 基础概念

- **节点（Node）**：工作流中的一个操作单元
- **工作流（Workflow）**：由多个节点组成的自动化流程
- **触发器（Trigger）**：启动工作流的条件

</template>

<template #premium>

## 核心功能详解

### 1. 触发器类型

n8n 支持多种触发器类型：

- **定时触发**：按照固定时间间隔执行
- **Webhook 触发**：通过 HTTP 请求触发
- **轮询触发**：定期检查数据变化

### 2. 数据处理

n8n 提供强大的数据处理能力：

```javascript
// 数据转换示例
const items = $input.all();
return items.map(item => ({
  name: item.json.name,
  email: item.json.email.toLowerCase(),
  timestamp: new Date().toISOString()
}));
```

### 3. 错误处理

合理的错误处理可以让工作流更加稳定：

- 使用 Error Trigger 捕获错误
- 设置重试机制
- 添加通知节点

### 4. 最佳实践

1. **模块化设计**：将复杂工作流拆分成多个子流程
2. **添加注释**：使用 Sticky Note 添加说明
3. **测试验证**：在生产环境使用前充分测试
4. **监控告警**：设置异常通知机制

## 实战案例

### 案例 1：自动发送每日报告

```yaml
触发器：Schedule Trigger (每天早上 9:00)
  ↓
数据获取：HTTP Request (获取统计数据)
  ↓
数据处理：Function Node (格式化数据)
  ↓
发送通知：Email Node (发送邮件报告)
```

### 案例 2：社交媒体内容同步

```yaml
触发器：RSS Feed Trigger
  ↓
内容过滤：IF Node (筛选符合条件的内容)
  ↓
格式转换：Function Node
  ↓
发布内容：Twitter Node / 微信公众号 API
```

## 进阶技巧

### 使用表达式

n8n 支持强大的表达式系统：

```javascript
// 日期处理
{{ $now.format('YYYY-MM-DD') }}

// 条件判断
{{ $json.status === 'active' ? '激活' : '未激活' }}

// 数组操作
{{ $json.users.length }}
```

### 子工作流

通过 Execute Workflow 节点可以调用其他工作流，实现代码复用。

### 凭证管理

安全地存储和使用 API 密钥、访问令牌等敏感信息。

## 总结

n8n 是一个功能强大、易于使用的自动化工具。通过学习本教程，你将能够：

- ✅ 理解 n8n 的核心概念
- ✅ 创建自己的自动化工作流
- ✅ 处理复杂的业务逻辑
- ✅ 优化工作流性能

</template>

</ArticleContent>

## 下一步

继续学习：[快速开始](/posts/quick-start)

---

*有问题或建议？欢迎在下方评论区留言！*
