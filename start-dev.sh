#!/bin/bash

# n8n 学习教程 - 开发环境启动脚本

echo "🚀 启动 n8n 学习教程开发环境..."
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo "✅ npm 版本: $(npm -v)"
echo ""

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    echo ""
fi

# 启动 API 服务器（后台运行）
echo "🔧 启动 API 服务器（端口 3001）..."
npm run server > server.log 2>&1 &
SERVER_PID=$!
echo "✅ API 服务器 PID: $SERVER_PID"
echo ""

# 等待 API 服务器启动
sleep 2

# 启动 VitePress 开发服务器
echo "📚 启动 VitePress 开发服务器（端口 5173）..."
echo ""
echo "================================================"
echo "  🎉 开发环境已启动！"
echo "================================================"
echo ""
echo "  📖 文档网站: http://localhost:5173"
echo "  🔧 API 服务: http://localhost:3001"
echo ""
echo "  提示："
echo "  - 验证码: n8n2024, auto2024, workflow, n8n"
echo "  - 可以注册测试账号进行登录"
echo "  - 按 Ctrl+C 停止服务"
echo ""
echo "================================================"
echo ""

# 启动 VitePress（前台运行）
npm run docs:dev

# 清理后台进程
echo ""
echo "🛑 停止 API 服务器..."
kill $SERVER_PID 2>/dev/null
echo "✅ 已停止所有服务"
