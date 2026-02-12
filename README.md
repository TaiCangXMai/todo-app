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
