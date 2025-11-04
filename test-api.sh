#!/bin/bash

# API 测试脚本

echo "🧪 开始测试 API..."
echo ""

# 测试验证码接口
echo "1. 测试验证码接口..."
RESULT=$(curl -s -X POST http://localhost:3001/api/verify-captcha \
  -H "Content-Type: application/json" \
  -d '{"articleId":"/posts/n8n-intro","captchaCode":"n8n2024"}')
echo "   结果: $RESULT"
echo ""

# 测试注册接口
echo "2. 测试注册接口..."
RESULT=$(curl -s -X POST http://localhost:3001/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}')
echo "   结果: $RESULT"
echo ""

# 测试登录接口
echo "3. 测试登录接口..."
RESULT=$(curl -s -X POST http://localhost:3001/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}')
echo "   结果: $RESULT"
echo ""

# 测试评论接口
echo "4. 测试获取评论接口..."
RESULT=$(curl -s http://localhost:3001/api/comments?articleId=/posts/n8n-intro)
echo "   结果: $RESULT"
echo ""

# 测试发表评论接口
echo "5. 测试发表评论接口..."
RESULT=$(curl -s -X POST http://localhost:3001/api/comments \
  -H "Content-Type: application/json" \
  -d '{"articleId":"/posts/n8n-intro","content":"测试评论","author":"test@example.com"}')
echo "   结果: $RESULT"
echo ""

echo "✅ API 测试完成！"
echo ""
echo "注意: 请确保 API 服务器正在运行 (npm run server)"
