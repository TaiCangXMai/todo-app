#!/bin/bash
# 推送到 GitHub 的脚本

# 确保在正确的目录
cd "/Users/taicang/Documents/cursor/我的python学习/todo-app"

# 检查是否在 Git 仓库中
if [ ! -d ".git" ]; then
    echo "❌ 错误：当前不在 Git 仓库中"
    echo "请确保在 todo-app 目录下执行此脚本"
    exit 1
fi

echo "✅ 当前目录: $(pwd)"
echo "✅ Git 仓库状态:"
git status --short

echo ""
echo "📤 准备推送到 GitHub..."
echo "远程地址: $(git remote get-url origin)"
echo ""

# 提交 README.md 的更改（如果有）
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 发现未提交的更改，正在提交..."
    git add .
    git commit -m "更新 README：添加 GitHub 推送说明"
fi

# 推送到 GitHub
echo ""
echo "🚀 正在推送到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 推送成功！"
    echo "🌐 查看仓库: https://github.com/TaiCang/todo-app"
else
    echo ""
    echo "❌ 推送失败，请检查："
    echo "1. GitHub 上是否已创建仓库: https://github.com/TaiCang/todo-app"
    echo "2. 是否有权限访问该仓库"
    echo "3. 网络连接是否正常"
fi
