# 个人待办清单

基于 Next.js 的简单待办事项网页，支持添加、完成、删除，数据保存在浏览器本地。

## 运行方式

确保已安装 Node.js（建议 18+），在项目目录下执行：

```bash
cd todo-app
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000) 即可使用。

## 功能

- 输入待办内容，回车或点击「添加」新增
- 点击左侧圆圈标记完成/未完成
- 鼠标悬停项右侧显示删除按钮，可删除该条
- 列表自动保存在本地，刷新页面不会丢失

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## 推送到 GitHub

1. **在 GitHub 上新建仓库**
   - 打开 [github.com/new](https://github.com/new)
   - 填写仓库名（如 `todo-app`），选 Public，**不要**勾选 “Add a README”
   - 点击 Create repository

2. **在本地添加远程并推送**（将 `你的用户名` 和 `todo-app` 换成你的 GitHub 用户名和仓库名）：

```bash
cd "/Users/taicang/Documents/cursor/我的python学习/todo-app"
git remote add origin https://github.com/你的用户名/todo-app.git
git branch -M main
git push -u origin main
```

若使用 SSH：

```bash
git remote add origin git@github.com:你的用户名/todo-app.git
git push -u origin main
```

首次推送如提示登录，按提示在浏览器中完成 GitHub 认证即可。
