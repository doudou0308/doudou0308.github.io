# doudou 的博客

站点地址为 [doudou0308.github.io](https://doudou0308.github.io/)。

博客源码在 `XHBlogs/`。文章放在 `XHBlogs/posts/`，以 Markdown 编写。日期在 front matter 中使用引号，例如 `date: "2026-11-28"`。推送到 `main` 后，GitHub Actions 会构建并发布到 GitHub Pages。

本地预览使用 Node.js 24，在 `XHBlogs/` 中运行 `npm ci` 和 `npm run dev`。运行 `npm run build` 可以生成 `XHBlogs/out/`。

主题基于 [heiehiehi/XinghuisamaBlogs](https://github.com/heiehiehi/XinghuisamaBlogs/tree/a5d98c880af25e124d6b4c3130b2193efa90d923)，按 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) 使用，见 [LICENSE](LICENSE)。本仓库改为静态导出，更新了博客资料，移除了演示文章，并迁入原 Hugo 站点的两篇文章。AI 聊天、评论登录和在线音乐服务在 Pages 版本中停用。
