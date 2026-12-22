<p align="center">
  <img src="images/logo.png" alt="Fairy Oracle Sanctuary" width="180">
</p>

<h1 align="center">Fairy Oracle Sanctuary | 天机阁</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh.md">简体中文</a>
</p>

天机阁是一个开发者团体，也是东方 Project 同人社团。我们倡导自由软件，通过开源协作开发视频工具、界面组件和游戏。这个仓库维护天机阁官网。

[访问官网](https://fairy.ora-san.org/) · [浏览全部项目](https://fairy.ora-san.org/projects) · [阅读简章](https://docs.ora-san.org/) · [加入 Discord](https://discord.gg/TfuNYPsjmQ)

## 代表作品

| 项目 | 用途 |
| --- | --- |
| [Kekkai Workshop](https://fkw.ora-san.org/) | 管理视频汉化项目，提取字幕、辅助翻译和压制视频 |
| [Easy FFmpeg](https://easypeg.ora-san.org/) | 通过可视化任务队列批量处理视频 |
| [界域新识界](https://xsj.ora-san.org/) | 东方 Project 同人弹幕射击游戏 |
| [Qt-Fluent-Widgets](https://github.com/Fairy-Oracle-Sanctuary/Qt-Fluent-Widgets) | 为 Qt 应用提供 Fluent Design 界面组件 |
| [PySide6-Fluent-Widgets-Pro](https://github.com/Fairy-Oracle-Sanctuary/PySide6-Fluent-Widgets-Pro) | 为 PySide6 应用提供 Fluent Design 界面组件 |
| [NEO-Bot-Framework](https://github.com/Fairy-Oracle-Sanctuary/NEO-Bot-Framework) | 基于 TypeScript 的机器人开发框架 |

## 本地预览

官网使用原生 HTML、CSS 和 JavaScript，支持 12 种语言和明暗主题。静态页面无需构建。在仓库根目录用 Python 3 启动本地服务器。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开[首页](http://127.0.0.1:8000/)或[项目页](http://127.0.0.1:8000/projects.html)。静态服务器无法运行赞助名单接口。

如需同时调试 Pages Functions，请安装 Node.js，在仓库根目录运行以下命令，然后访问 [localhost:8788](http://localhost:8788/)。

```sh
npx wrangler pages dev .
```

## 维护内容

| 文件 | 修改内容 |
| --- | --- |
| [index.html](index.html) | 首页结构、导航、团队介绍与社区入口 |
| [projects.html](projects.html) | 项目目录和搜索框 |
| [css/style.css](css/style.css) | 主题配色、响应式布局和动效 |
| [js/theme.js](js/theme.js) | 首屏主题、系统偏好与手动切换 |
| [js/main.js](js/main.js) | 项目数据、翻译、成员名单、搜索和页面交互 |
| [images/](images/) | 标志、背景、项目封面与头像 |
| [functions/api/sponsors.js](functions/api/sponsors.js) | 在服务端请求爱发电赞助名单 |

新增项目时，把封面放入 `images/`，在 `projectsData` 中添加条目，并在 `messages` 的各语言版本中补齐 `projects.items.<id>.name` 和 `projects.items.<id>.desc`。首页展示数组中的前 6 项，项目页按 `projectCategories` 分组。

## 部署到 Cloudflare Pages

本仓库可以直接作为静态资源目录。新建 Pages 项目时，可将构建命令设为 `exit 0`，输出目录设为 `.`（仓库根目录）。Pages Functions 通过 `/api/sponsors` 提供赞助名单。

在对应环境中配置 `AFDIAN_USER_ID`，并将 `AFDIAN_API_TOKEN` 保存为加密密钥。请勿把密钥写入前端代码或提交到仓库。仅预览页面样式时无需这些凭据。

[静态站点部署指南](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Pages Functions 本地开发](https://developers.cloudflare.com/pages/functions/local-development/)

## 许可证

本站的图片和视觉素材采用 [CC BY-SA 4.0 署名-相同方式共享](LICENSE-PICTURE) 许可。各展示项目的代码许可请查阅对应仓库。
