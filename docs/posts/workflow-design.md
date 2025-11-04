# 工作流设计

学习如何设计高效、可维护的 n8n 工作流。

## 设计原则

良好的工作流设计应该遵循以下原则：

1. **单一职责**：每个工作流只做一件事
2. **可维护性**：代码清晰，易于理解和修改
3. **可扩展性**：便于添加新功能
4. **容错性**：能够处理异常情况

## 工作流架构

<ArticleContent>

<template #free>

### 基础架构

一个典型的工作流包含以下部分：

```
触发器 → 数据获取 → 数据处理 → 数据输出
```

### 示例：用户注册流程

```yaml
Webhook Trigger (接收注册请求)
  ↓
Validate Input (验证输入数据)
  ↓
Create User (创建用户)
  ↓
Send Welcome Email (发送欢迎邮件)
```

</template>

<template #premium>

## 高级架构模式

### 1. 管道模式（Pipeline）

适用于数据处理流程：

```yaml
Source → Transform 1 → Transform 2 → Transform 3 → Sink
```

示例：数据同步工作流

```javascript
// Extract（提取）
HTTP Request → Get data from API

// Transform（转换）
Function Node → Clean and format data
Set Node → Add metadata
Filter Node → Remove duplicates

// Load（加载）
Database Node → Save to database
```

### 2. 扇出/扇入模式（Fan-out/Fan-in）

并行处理多个任务：

```yaml
        → Process A →
Input →  → Process B → Merge → Output
        → Process C →
```

### 3. 事件驱动模式

基于事件触发的工作流：

```yaml
Event Source (Webhook/Message Queue)
  ↓
Event Router (根据事件类型路由)
  ↓
  ├→ Handler A (处理类型 A)
  ├→ Handler B (处理类型 B)
  └→ Handler C (处理类型 C)
```

### 4. 补偿模式

处理失败时的回滚逻辑：

```javascript
// 主流程
try {
  Step 1: Create Order
  Step 2: Process Payment
  Step 3: Update Inventory
  Step 4: Send Confirmation
} catch (error) {
  // 补偿流程
  if (step >= 3) Rollback Inventory
  if (step >= 2) Refund Payment
  if (step >= 1) Cancel Order
  Notify Admin
}
```

## 实战案例

### 案例 1：内容审核系统

```yaml
# 工作流：content-moderation

Trigger: Webhook (POST /api/content)
  ↓
Validate: Check required fields
  ↓
AI Moderation: Call moderation API
  ↓
IF: confidence > 0.8
  ├─ True → Auto Approve
  │   ↓
  │   Publish Content
  │   ↓
  │   Notify Author: "Approved"
  │
  └─ False → Manual Review
      ↓
      Add to Review Queue
      ↓
      Notify Moderator
```

实现代码：

```javascript
// AI 审核节点
const content = $json.content;

const moderationResult = await $http.post('https://api.moderation.com/analyze', {
  text: content,
  checks: ['spam', 'profanity', 'toxicity']
});

return [{
  json: {
    ...$ json,
    moderation: {
      score: moderationResult.score,
      flags: moderationResult.flags,
      confidence: moderationResult.confidence
    }
  }
}];
```

### 案例 2：订单处理系统

```yaml
# 工作流：order-processing

Webhook: New Order
  ↓
Split In Batches: Process items
  ↓
  ├→ Check Inventory
  │   ↓
  │   IF: In Stock
  │   ├─ Reserve Item
  │   └─ Add to Unavailable List
  │
  ↓
Merge: Combine results
  ↓
IF: All Items Available
├─ True:
│   ├→ Calculate Total
│   ├→ Process Payment
│   ├→ Create Shipment
│   └→ Send Confirmation
│
└─ False:
    ├→ Notify Unavailable Items
    └→ Offer Alternatives
```

### 案例 3：多渠道通知系统

```yaml
# 工作流：multi-channel-notification

Trigger: New Event
  ↓
Get User Preferences
  ↓
Switch: notification_channel
  ├─ email → Send Email
  ├─ sms → Send SMS
  ├─ push → Send Push Notification
  ├─ webhook → Call Webhook
  └─ all → Send to All Channels
  ↓
Log Notification
  ↓
Update Delivery Status
```

## 数据流设计

### 数据结构规范

保持一致的数据结构：

```javascript
// 标准数据格式
{
  "metadata": {
    "timestamp": "2024-01-01T00:00:00Z",
    "source": "api",
    "version": "1.0"
  },
  "data": {
    // 实际数据
  },
  "status": {
    "code": 200,
    "message": "success"
  }
}
```

### 数据转换最佳实践

```javascript
// 1. 数据清洗
const cleanData = (input) => {
  return {
    id: input.id?.toString().trim(),
    email: input.email?.toLowerCase().trim(),
    name: input.name?.trim(),
    tags: input.tags?.filter(Boolean) || []
  };
};

// 2. 数据验证
const validateData = (data) => {
  const errors = [];
  
  if (!data.email?.includes('@')) {
    errors.push('Invalid email');
  }
  
  if (!data.name || data.name.length < 2) {
    errors.push('Invalid name');
  }
  
  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }
  
  return true;
};

// 3. 数据丰富
const enrichData = async (data) => {
  return {
    ...data,
    enriched_at: new Date().toISOString(),
    user_agent: $execution.context.userAgent,
    ip_address: $execution.context.ipAddress
  };
};
```

## 性能优化

### 1. 批量处理

```javascript
// 不推荐：逐个处理
for (const item of items) {
  await processItem(item);
}

// 推荐：批量处理
const batchSize = 100;
for (let i = 0; i < items.length; i += batchSize) {
  const batch = items.slice(i, i + batchSize);
  await processBatch(batch);
}
```

### 2. 并行执行

使用 Split In Batches 节点并行处理：

```yaml
Split In Batches
  ↓
Process Item (多个实例并行运行)
  ↓
Merge Results
```

### 3. 缓存策略

```javascript
// 使用 n8n 的静态数据缓存
const getCachedData = async (key) => {
  const cache = $staticData;
  
  if (cache[key] && cache[key].expires > Date.now()) {
    return cache[key].data;
  }
  
  const data = await fetchData();
  cache[key] = {
    data: data,
    expires: Date.now() + 3600000 // 1 hour
  };
  
  return data;
};
```

### 4. 限流控制

```javascript
// 实现简单的限流
const rateLimiter = {
  tokens: 10,
  maxTokens: 10,
  refillRate: 1, // per second
  lastRefill: Date.now()
};

const checkRateLimit = () => {
  const now = Date.now();
  const timePassed = (now - rateLimiter.lastRefill) / 1000;
  
  rateLimiter.tokens = Math.min(
    rateLimiter.maxTokens,
    rateLimiter.tokens + timePassed * rateLimiter.refillRate
  );
  
  rateLimiter.lastRefill = now;
  
  if (rateLimiter.tokens < 1) {
    throw new Error('Rate limit exceeded');
  }
  
  rateLimiter.tokens -= 1;
};
```

## 监控与日志

### 日志记录

```javascript
// 结构化日志
const log = {
  timestamp: new Date().toISOString(),
  level: 'INFO',
  workflow: $workflow.name,
  execution: $execution.id,
  node: $node.name,
  message: 'Processing completed',
  data: {
    items_processed: $input.all().length,
    duration: $execution.duration
  }
};

// 发送到日志服务
await $http.post('https://logs.example.com/api/log', log);
```

### 性能监控

```javascript
// 监控节点执行时间
const startTime = Date.now();

// 执行操作
const result = await processData($input.all());

const duration = Date.now() - startTime;

if (duration > 5000) {
  // 发送告警
  await notifySlowExecution({
    node: $node.name,
    duration: duration,
    threshold: 5000
  });
}

return result;
```

## 测试策略

### 单元测试

为关键逻辑编写测试：

```javascript
// 测试数据转换函数
const testDataTransform = () => {
  const input = { name: '  John  ', email: 'JOHN@EXAMPLE.COM' };
  const expected = { name: 'John', email: 'john@example.com' };
  const result = transformData(input);
  
  if (JSON.stringify(result) !== JSON.stringify(expected)) {
    throw new Error('Test failed');
  }
};
```

### 集成测试

测试完整工作流：

```yaml
Test Workflow:
  1. Prepare Test Data
  2. Execute Main Workflow
  3. Verify Results
  4. Cleanup
```

## 安全最佳实践

### 1. 输入验证

```javascript
// 验证和清理输入
const validateInput = (input) => {
  // 防止 SQL 注入
  const sanitized = input.replace(/[';--]/g, '');
  
  // 防止 XSS
  const escaped = sanitized
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  return escaped;
};
```

### 2. 敏感数据处理

```javascript
// 不要在日志中暴露敏感信息
const logData = (data) => {
  const safe = { ...data };
  
  // 脱敏处理
  if (safe.password) safe.password = '***';
  if (safe.apiKey) safe.apiKey = safe.apiKey.slice(0, 4) + '***';
  if (safe.email) safe.email = safe.email.replace(/(.{2}).*@/, '$1***@');
  
  console.log(safe);
};
```

### 3. 权限控制

```javascript
// 检查用户权限
const checkPermission = async (userId, action) => {
  const permissions = await getUserPermissions(userId);
  
  if (!permissions.includes(action)) {
    throw new Error('Permission denied');
  }
};
```

## 总结

优秀的工作流设计需要：

- ✅ 清晰的架构
- ✅ 合理的数据流
- ✅ 良好的性能
- ✅ 完善的监控
- ✅ 充分的测试
- ✅ 安全的实现

下一篇：[高级技巧](/posts/advanced-tips)

</template>

</ArticleContent>

---

*分享你的工作流设计经验，帮助更多人学习！*
