# 高级技巧

掌握 n8n 的高级功能，打造专业级自动化工作流。

## 表达式系统

n8n 提供强大的表达式系统，让你可以动态处理数据。

<ArticleContent>

<template #free>

### 基础表达式

```javascript
// 访问数据
{{ $json.fieldName }}
{{ $json["field-with-dash"] }}

// 数学运算
{{ $json.price * 1.2 }}
{{ Math.round($json.value) }}

// 字符串操作
{{ $json.name.toUpperCase() }}
{{ $json.text.substring(0, 100) }}

// 日期处理
{{ $now }}
{{ $today }}
{{ $now.plus({days: 7}) }}
```

### 常用函数

```javascript
// 数组操作
{{ $json.items.length }}
{{ $json.items.map(item => item.name) }}
{{ $json.items.filter(item => item.active) }}

// 对象操作
{{ Object.keys($json) }}
{{ Object.values($json) }}
```

</template>

<template #premium>

## 高级表达式技巧

### 1. 复杂数据转换

```javascript
// 多层数据处理
{{
  $json.users
    .filter(user => user.age > 18)
    .map(user => ({
      id: user.id,
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.email.toLowerCase()
    }))
    .sort((a, b) => a.fullName.localeCompare(b.fullName))
}}
```

### 2. 条件表达式

```javascript
// 三元运算符
{{ $json.status === 'active' ? '激活' : '未激活' }}

// 复杂条件
{{
  $json.score >= 90 ? 'A' :
  $json.score >= 80 ? 'B' :
  $json.score >= 70 ? 'C' :
  'D'
}}

// 空值处理
{{ $json.name || 'Unknown' }}
{{ $json.price ?? 0 }}
```

### 3. 日期时间处理

```javascript
// Luxon 库的使用
{{ $now.toFormat('yyyy-MM-dd HH:mm:ss') }}
{{ $now.toISO() }}
{{ $now.setZone('Asia/Shanghai').toFormat('HH:mm') }}

// 日期计算
{{ $now.plus({days: 7, hours: 12}) }}
{{ $now.minus({months: 1}) }}
{{ $now.startOf('month') }}
{{ $now.endOf('week') }}

// 日期比较
{{ $json.expireDate > $now }}
{{ $now.diff($json.startDate, 'days').days }}
```

### 4. 正则表达式

```javascript
// 模式匹配
{{ /^\d{4}-\d{2}-\d{2}$/.test($json.date) }}
{{ $json.email.match(/^[\w.-]+@[\w.-]+\.\w+$/) }}

// 字符串替换
{{ $json.text.replace(/\s+/g, '-') }}
{{ $json.phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3') }}

// 提取信息
{{ $json.url.match(/\/posts\/(\d+)/)[1] }}
```

## 高级节点使用

### Function 节点进阶

```javascript
// 访问所有输入项
const items = $input.all();

// 处理多个输入
items.forEach((item, index) => {
  console.log(`Processing item ${index}:`, item.json);
});

// 访问工作流上下文
const workflowId = $workflow.id;
const executionId = $execution.id;
const nodeId = $node.id;

// 访问其他节点的数据
const previousNodeData = $node["HTTP Request"].json;

// 返回多个项
return items.map(item => ({
  json: {
    original: item.json,
    processed: processData(item.json)
  }
}));

// 返回空结果（终止流程）
return [];
```

### Code 节点技巧

```javascript
// 使用外部库
const crypto = require('crypto');
const hash = crypto.createHash('sha256')
  .update($input.first().json.data)
  .digest('hex');

// 异步操作
const items = $input.all();
const results = [];

for (const item of items) {
  const result = await fetch('https://api.example.com/process', {
    method: 'POST',
    body: JSON.stringify(item.json)
  });
  
  results.push({
    json: await result.json()
  });
}

return results;

// 错误处理
try {
  const result = await riskyOperation();
  return [{ json: result }];
} catch (error) {
  // 记录错误但继续执行
  console.error('Operation failed:', error);
  return [{ json: { error: error.message, success: false } }];
}
```

### HTTP Request 节点高级用法

```javascript
// 动态 URL
URL: https://api.example.com/users/{{ $json.userId }}/posts

// 自定义请求头
Headers:
  Authorization: Bearer {{ $credentials.apiToken }}
  X-Custom-Header: {{ $json.customValue }}
  User-Agent: n8n-workflow/1.0

// 请求体模板
Body:
{
  "data": {
    "type": "{{ $json.type }}",
    "attributes": {
      "name": "{{ $json.name }}",
      "timestamp": "{{ $now.toISO() }}"
    }
  }
}

// 响应处理
Response Format: JSON
Extract: {{ $response.body.data.items }}
```

## 子工作流

### 创建可复用的子工作流

```yaml
# 子工作流：send-notification

Input:
  - message (string)
  - recipient (string)
  - channel (string)

Processing:
  1. Format Message
  2. Get User Preferences
  3. Route by Channel
  4. Send Notification
  5. Log Result

Output:
  - success (boolean)
  - deliveryId (string)
```

### 调用子工作流

```javascript
// 在主工作流中调用
Execute Workflow:
  Workflow: send-notification
  Data:
    message: "{{ $json.content }}"
    recipient: "{{ $json.email }}"
    channel: "email"
```

### 子工作流最佳实践

```javascript
// 1. 定义清晰的输入输出
const INPUT_SCHEMA = {
  required: ['userId', 'action'],
  optional: ['metadata']
};

// 2. 验证输入
const validateInput = (input) => {
  for (const field of INPUT_SCHEMA.required) {
    if (!input[field]) {
      throw new Error(`Missing required field: ${field}`);
    }
  }
};

// 3. 返回标准格式
return [{
  json: {
    success: true,
    data: result,
    metadata: {
      processedAt: new Date().toISOString(),
      workflowId: $workflow.id
    }
  }
}];
```

## Webhook 高级应用

### 安全的 Webhook

```javascript
// 验证签名
const crypto = require('crypto');

const verifySignature = (payload, signature, secret) => {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');
  
  return signature === expectedSignature;
};

const signature = $request.headers['x-signature'];
const payload = $request.body;

if (!verifySignature(payload, signature, 'your-secret')) {
  $response.status(401).json({ error: 'Invalid signature' });
  return [];
}
```

### 自定义响应

```javascript
// Webhook 响应节点
Respond to Webhook:
  Response Code: 200
  Response Body:
    {
      "success": true,
      "message": "Data received",
      "id": "{{ $json.recordId }}",
      "timestamp": "{{ $now.toISO() }}"
    }
  Headers:
    Content-Type: application/json
    X-Request-Id: "{{ $execution.id }}"
```

### Webhook 路由

```yaml
Webhook → Parse Request
  ↓
  Switch (action type)
  ├─ create → Create Handler
  ├─ update → Update Handler
  ├─ delete → Delete Handler
  └─ default → Error Handler
  ↓
  Respond to Webhook
```

## 数据库操作

### 批量操作

```javascript
// 批量插入
const items = $input.all();
const values = items.map(item => [
  item.json.name,
  item.json.email,
  item.json.status
]);

const query = `
  INSERT INTO users (name, email, status)
  VALUES ?
`;

await db.query(query, [values]);
```

### 事务处理

```javascript
// PostgreSQL 事务
const client = await pool.connect();

try {
  await client.query('BEGIN');
  
  // 操作 1
  await client.query('INSERT INTO orders (user_id, amount) VALUES ($1, $2)', 
    [userId, amount]);
  
  // 操作 2
  await client.query('UPDATE accounts SET balance = balance - $1 WHERE user_id = $2',
    [amount, userId]);
  
  await client.query('COMMIT');
  
  return [{ json: { success: true } }];
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  client.release();
}
```

### 查询优化

```javascript
// 使用索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_posts_created_at ON posts(created_at);

// 分页查询
const page = $json.page || 1;
const limit = $json.limit || 20;
const offset = (page - 1) * limit;

const query = `
  SELECT * FROM posts
  WHERE status = 'published'
  ORDER BY created_at DESC
  LIMIT $1 OFFSET $2
`;

const results = await db.query(query, [limit, offset]);
```

## 错误处理策略

### 重试机制

```javascript
const maxRetries = 3;
const retryDelay = 1000; // ms

const retryWithBackoff = async (fn, retries = 0) => {
  try {
    return await fn();
  } catch (error) {
    if (retries >= maxRetries) {
      throw error;
    }
    
    const delay = retryDelay * Math.pow(2, retries);
    await new Promise(resolve => setTimeout(resolve, delay));
    
    return retryWithBackoff(fn, retries + 1);
  }
};

// 使用
const result = await retryWithBackoff(async () => {
  return await fetch('https://api.example.com/data');
});
```

### 降级处理

```javascript
const fetchWithFallback = async (primaryUrl, fallbackUrl) => {
  try {
    return await fetch(primaryUrl);
  } catch (error) {
    console.warn('Primary source failed, using fallback');
    
    try {
      return await fetch(fallbackUrl);
    } catch (fallbackError) {
      // 返回缓存数据
      return getCachedData();
    }
  }
};
```

### 错误监控

```javascript
const monitorError = async (error, context) => {
  const errorData = {
    message: error.message,
    stack: error.stack,
    context: {
      workflow: $workflow.name,
      execution: $execution.id,
      node: $node.name,
      ...context
    },
    timestamp: new Date().toISOString()
  };
  
  // 发送到错误监控服务
  await fetch('https://monitoring.example.com/api/errors', {
    method: 'POST',
    body: JSON.stringify(errorData)
  });
  
  // 发送告警通知
  if (error.critical) {
    await sendAlertNotification(errorData);
  }
};
```

## 性能优化技巧

### 1. 并发控制

```javascript
// 限制并发数
const pLimit = (concurrency) => {
  const queue = [];
  let activeCount = 0;
  
  const next = () => {
    activeCount--;
    if (queue.length > 0) {
      queue.shift()();
    }
  };
  
  const run = async (fn) => {
    return new Promise((resolve, reject) => {
      const execute = async () => {
        activeCount++;
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        } finally {
          next();
        }
      };
      
      if (activeCount < concurrency) {
        execute();
      } else {
        queue.push(execute);
      }
    });
  };
  
  return run;
};

// 使用
const limit = pLimit(5);
const promises = items.map(item => 
  limit(() => processItem(item))
);

const results = await Promise.all(promises);
```

### 2. 数据流优化

```javascript
// 避免大数组操作
// 不推荐
const allData = await fetchAllData(); // 可能有几百万条
const processed = allData.map(processItem);

// 推荐：使用流式处理
const processStream = async function* () {
  const batchSize = 1000;
  let offset = 0;
  
  while (true) {
    const batch = await fetchBatch(offset, batchSize);
    if (batch.length === 0) break;
    
    for (const item of batch) {
      yield processItem(item);
    }
    
    offset += batchSize;
  }
};

for await (const result of processStream()) {
  await saveResult(result);
}
```

### 3. 缓存策略

```javascript
// 多级缓存
class CacheManager {
  constructor() {
    this.memoryCache = new Map();
    this.diskCache = null; // 可以使用 Redis 等
  }
  
  async get(key) {
    // L1: 内存缓存
    if (this.memoryCache.has(key)) {
      return this.memoryCache.get(key);
    }
    
    // L2: 磁盘缓存
    const diskValue = await this.diskCache?.get(key);
    if (diskValue) {
      this.memoryCache.set(key, diskValue);
      return diskValue;
    }
    
    return null;
  }
  
  async set(key, value, ttl = 3600) {
    this.memoryCache.set(key, value);
    await this.diskCache?.set(key, value, ttl);
  }
}
```

## 集成第三方服务

### 自定义 API 集成

```javascript
// 创建 API 客户端类
class CustomAPIClient {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }
  
  async request(method, endpoint, data = null) {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      method,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      }
    };
    
    if (data) {
      options.body = JSON.stringify(data);
    }
    
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    return await response.json();
  }
  
  async getUsers() {
    return this.request('GET', '/users');
  }
  
  async createUser(userData) {
    return this.request('POST', '/users', userData);
  }
}

// 使用
const client = new CustomAPIClient(
  $credentials.apiKey,
  'https://api.example.com'
);

const users = await client.getUsers();
```

### OAuth 认证

```javascript
// OAuth 2.0 流程
const getAccessToken = async (code) => {
  const response = await fetch('https://oauth.example.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      client_id: $credentials.clientId,
      client_secret: $credentials.clientSecret,
      redirect_uri: $credentials.redirectUri
    })
  });
  
  return await response.json();
};

// 刷新 token
const refreshAccessToken = async (refreshToken) => {
  const response = await fetch('https://oauth.example.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: $credentials.clientId,
      client_secret: $credentials.clientSecret
    })
  });
  
  return await response.json();
};
```

## 实战：构建完整的自动化系统

### 案例：智能客服系统

```yaml
# 主工作流：customer-support-system

1. Webhook: Receive customer message
   ↓
2. Classify Intent: AI 分类
   ├─ FAQ → Search Knowledge Base → Auto Response
   ├─ Technical → Create Ticket → Notify Tech Team
   ├─ Sales → Forward to Sales Team
   └─ Complex → Human Review Queue
   ↓
3. Send Response
   ↓
4. Log Interaction
   ↓
5. Update Analytics

# 子工作流：search-knowledge-base
- Vector Search
- Similarity Matching
- Generate Answer with AI

# 子工作流：create-ticket
- Validate Data
- Assign Priority
- Create in Ticket System
- Notify Assignee

# 子工作流：send-response
- Format Message
- Translate if needed
- Send via Multiple Channels
- Track Delivery
```

## 总结

掌握这些高级技巧，你可以：

- ✅ 构建复杂的数据处理流程
- ✅ 优化工作流性能
- ✅ 实现可靠的错误处理
- ✅ 集成各种第三方服务
- ✅ 打造企业级自动化系统

继续探索 n8n 的无限可能！

</template>

</ArticleContent>

---

*你有什么独特的 n8n 使用技巧？在评论区分享吧！*
