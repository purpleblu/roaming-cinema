# 李淇凡的个人网站

[个人主页](https://purpleblu.github.io/roaming-cinema/) · [作品集](https://purpleblu.github.io/roaming-cinema/portfolio/) · [天台文章](https://purpleblu.github.io/roaming-cinema/#roof)

## 预览

在此目录运行本地静态服务器，使用支持 WebGL 2 的浏览器打开 [本地预览](http://127.0.0.1:8000/)。网页会读取胶卷图片和 Markdown 文章，建议通过 HTTP 访问。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## 维护

编辑根目录的 `content.js`。作品集的数据仍在 `portfolio/content.js` 中。

- `profile` 是前台正文。联系链接使用 `phone` 和 `email`。放映厅读取 `portfolio` 地址。保留了旧的 `works` 条目。
- 海边放映厅读取 `reels`。把清晰的静态首页截图放入 reels 文件夹，建议 1440 × 936。按已有格式添加一条 name、image、url 即可。点击放映机换卷，点击银幕打开对应网站。
- 天台读取 `articles`。把 UTF-8 编码的 Markdown 和文中配图放到 articles 目录，文件名为 slug 加 .md。追加一条 slug、title、subtitle、date 和可选的 cover。阅读器支持首行标题、空行分段、独立图片行、分隔线和二级小标题。示例见《一切如你所见》。阅读页地址为 read.html?post=加上文章的 slug。
- 点击猫摊查看留言，点摊旁路灯切换昼夜。背面的玻璃水族馆和步道漫游仍可用。

## 接入公开留言

首页通过 content.js 中的 guestbook 配置访问 Supabase public.comments。匿名访客可以读取和新增留言，提交字段为 name 和 content（最多 200 字），created_at 由数据库生成。刷新页面或重开猫摊可查看最新 50 条。

共享读取失败时显示本机留言，提交失败时尝试保存在本机。旧留言和本机保存的留言不会自动上传。旧版 popcorn.sql 仅适用于原来的 popcorn 表，当前项目无需运行。

[Supabase 数据权限说明](https://supabase.com/docs/guides/api/securing-your-api)

## 发布

GitHub Pages 从 main 根目录发布。保留 .nojekyll、portfolio、THREE-LICENSE.txt 及素材目录。

