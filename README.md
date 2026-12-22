<p align="center">
  <img src="images/logo.png" alt="Fairy Oracle Sanctuary" width="180">
</p>

<h1 align="center">Fairy Oracle Sanctuary | 天机阁</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh.md">简体中文</a>
</p>

Fairy Oracle Sanctuary (天机阁) is a developer collective and Touhou Project fan circle. We make video tools, UI components and games through open collaboration, guided by the principles of free software. This repository hosts our official website.

[Website](https://fairy.ora-san.org/) · [All projects](https://fairy.ora-san.org/projects) · [Manifesto](https://docs.ora-san.org/) · [Discord](https://discord.gg/TfuNYPsjmQ)

## Featured projects

| Project | Description |
| --- | --- |
| [Kekkai Workshop](https://fkw.ora-san.org/) | Manage video localization, extract subtitles, translate and encode video |
| [Easy FFmpeg](https://easypeg.ora-san.org/) | Process videos in batches with a visual task queue |
| [Another Area & Arcknowledge](https://xsj.ora-san.org/) | A Touhou Project fan-made bullet hell shooter |
| [Qt-Fluent-Widgets](https://github.com/Fairy-Oracle-Sanctuary/Qt-Fluent-Widgets) | Fluent Design components for Qt |
| [PySide6-Fluent-Widgets-Pro](https://github.com/Fairy-Oracle-Sanctuary/PySide6-Fluent-Widgets-Pro) | Fluent Design components for PySide6 |
| [NEO-Bot-Framework](https://github.com/Fairy-Oracle-Sanctuary/NEO-Bot-Framework) | A TypeScript framework for building bots |

## Local preview

The site uses plain HTML, CSS and JavaScript. It supports 12 languages and light and dark themes. The static pages need no build step. From the repository root, start a server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open the [home page](http://127.0.0.1:8000/) or [project catalog](http://127.0.0.1:8000/projects.html). The static server cannot run the sponsors endpoint.

To test Pages Functions as well, install Node.js, run the following command from the repository root and visit [localhost:8788](http://localhost:8788/).

```sh
npx wrangler pages dev .
```

## Editing the site

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Home page structure, navigation, introduction and community links |
| [projects.html](projects.html) | Project catalog and search field |
| [css/style.css](css/style.css) | Theme colors, responsive layout and animations |
| [js/theme.js](js/theme.js) | Early theme selection, system preferences and manual switching |
| [js/main.js](js/main.js) | Project data, translations, community lists, search and interactions |
| [images/](images/) | Logos, backgrounds, project covers and avatars |
| [functions/api/sponsors.js](functions/api/sponsors.js) | Server-side requests to Afdian for the sponsor list |

To add a project, place its cover in `images/`, add an entry to `projectsData` and fill in `projects.items.<id>.name` and `projects.items.<id>.desc` for each locale in `messages`. The home page shows the first six entries. The catalog groups projects by `projectCategories`.

## Cloudflare Pages deployment

The repository root contains the static site. For a new Pages project, use `exit 0` as the build command and `.` (the repository root) as the output directory. Pages Functions serves the sponsor list at `/api/sponsors`.

Set `AFDIAN_USER_ID` in the relevant environment and store `AFDIAN_API_TOKEN` as an encrypted secret. Keep credentials out of frontend code and version control. You can preview the design without credentials.

[Static site deployment guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Local development with Pages Functions](https://developers.cloudflare.com/pages/functions/local-development/)

## License

The site's images and visual assets are licensed under [CC BY-SA 4.0](LICENSE-PICTURE). See each featured project's repository for its software license.
