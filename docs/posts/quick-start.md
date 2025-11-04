# 快速开始

本教程将带你快速上手 n8n，创建第一个工作流。

## 安装 n8n

<ArticleContent>

<template #free>

### 使用 Docker 安装（推荐）

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

访问 http://localhost:5678 即可使用。

### 使用 npm 安装

```bash
npm install n8n -g
n8n start
```

</template>

<template #premium>

## 创建第一个工作流

### 1. 添加触发器

点击左侧的 "+" 按钮，搜索并添加 "Schedule Trigger" 节点。

配置参数：
- **触发间隔**：Every 5 minutes
- **描述**：定时执行任务

### 2. 获取数据

添加 "HTTP Request" 节点：

```json
{
  "method": "GET",
  "url": "https://api.github.com/repos/n8n-io/n8n",
  "authentication": "None",
  "response": {
    "format": "json"
  }
}
```

### 3. 处理数据

添加 "Function" 节点处理数据：

```javascript
// 提取需要的字段
const repoData = $input.first().json;

return [{
  json: {
    name: repoData.name,
    stars: repoData.stargazers_count,
    forks: repoData.forks_count,
    updated: repoData.updated_at,
    message: `${repoData.name} 仓库有 ${repoData.stargazers_count} 个 Star！`
  }
}];
```

### 4. 发送通知

添加邮件通知节点（或其他通知方式）：

```yaml
节点：Send Email
收件人：your@email.com
主题：GitHub 仓库统计
内容：{{ $json.message }}
```

### 5. 激活工作流

点击右上角的激活开关，工作流就开始运行了！

## 常见节点介绍

### HTTP Request 节点

用于发送 HTTP 请求，支持：
- GET、POST、PUT、DELETE 等方法
- 自定义请求头
- 请求体配置
- 认证设置

### IF 节点

条件判断节点，根据条件决定流程走向：

```javascript
// 条件表达式示例
{{ $json.value > 100 }}
{{ $json.status === 'success' }}
{{ $json.email.includes('@gmail.com') }}
```

### Set 节点

设置或修改数据：

```json
{
  "values": {
    "timestamp": "={{ $now }}",
    "processed": true,
    "count": "={{ $json.items.length }}"
  }
}
```

### Code 节点

执行自定义 JavaScript 代码：

```javascript
// 复杂的数据处理逻辑
const items = $input.all();
const results = [];

for (const item of items) {
  const data = item.json;
  
  // 数据清洗
  const cleaned = {
    id: data.id,
    name: data.name.trim(),
    email: data.email.toLowerCase(),
    tags: data.tags.filter(tag => tag.length > 0)
  };
  
  results.push({ json: cleaned });
}

return results;
```

## 进阶技巧

### 使用变量

在节点中可以使用表达式访问数据：

```javascript
// 访问上一个节点的数据
{{ $json.fieldName }}

// 访问特定节点的数据
{{ $node["NodeName"].json.fieldName }}

// 访问所有数据项
{{ $items }}

// 当前时间
{{ $now }}

// 工作流信息
{{ $workflow.name }}
{{ $execution.id }}
```

### 错误处理

配置节点的错误处理：

1. **继续执行**：忽略错误，继续后续节点
2. **停止执行**：遇到错误立即停止
3. **重试**：设置重试次数和间隔

### 调试技巧

- 使用 "Execute Node" 测试单个节点
- 查看节点的输入输出数据
- 使用 Sticky Note 添加注释
- 启用 "Debug Mode" 查看详细日志

## 实用工作流模板

### 模板 1：自动备份数据库

```yaml
Schedule Trigger (每天凌晨 2:00)
  ↓
Execute Command (执行备份命令)
  ↓
Compress File (压缩备份文件)
  ↓
Upload to S3 (上传到云存储)
  ↓
Send Notification (发送完成通知)
```

### 模板 2：监控网站状态

```yaml
Schedule Trigger (每 5 分钟)
  ↓
HTTP Request (检查网站状态)
  ↓
IF (status !== 200)
  ↓
  Send Alert (发送告警)
```

### 模板 3：内容聚合

```yaml
RSS Feed Trigger
  ↓
Filter (筛选关键词)
  ↓
Translate (翻译内容)
  ↓
Post to Database (保存到数据库)
  ↓
Notify Subscribers (通知订阅者)
```

## 最佳实践

### 1. 工作流命名规范

使用清晰的命名：
- ✅ `daily-report-generator`
- ✅ `user-registration-notification`
- ❌ `workflow1`
- ❌ `test`

### 2. 节点注释

为关键节点添加说明：
```
节点名称：Validate Email
说明：验证邮箱格式，过滤无效邮箱
```

### 3. 数据验证

在处理数据前进行验证：

```javascript
// 验证必要字段
if (!$json.email || !$json.name) {
  throw new Error('缺少必要字段');
}

// 验证数据格式
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test($json.email)) {
  throw new Error('邮箱格式不正确');
}
```

### 4. 性能优化

- 使用批量处理减少 API 调用
- 设置合理的触发间隔
- 避免不必要的数据转换
- 使用缓存减少重复计算

## 常见问题

### Q: 如何调试工作流？

A: 点击 "Execute Workflow" 按钮手动执行，查看每个节点的输入输出数据。

### Q: 如何处理大量数据？

A: 使用 "Split In Batches" 节点分批处理数据。

### Q: 如何定时执行工作流？

A: 使用 "Schedule Trigger" 或 "Cron" 节点设置定时任务。

### Q: 如何保护敏感信息？

A: 使用 "Credentials" 功能安全存储 API 密钥等敏感信息。

## 总结

通过本教程，你已经学会了：

- ✅ 安装和启动 n8n
- ✅ 创建基本工作流
- ✅ 使用常见节点
- ✅ 调试和优化工作流

继续学习：[工作流设计](/posts/workflow-design)

</template>

</ArticleContent>

---

*觉得有帮助？在评论区分享你的第一个工作流吧！*
