// Project data - add new projects here
const projectsData = [
  {
    id: 'kekkaiWorkshop',
    url: 'https://fkw.ora-san.org/',
    image: 'images/kekkaiWorkshop.webp',
    tags: ['Video', 'Localization', 'AI', 'Automation'],
    category: 'free-software'
  },
  {
    id: 'easypeg',
    url: 'https://easypeg.ora-san.org/',
    image: 'images/easypeg.webp',
    tags: ['Video', 'FFmpeg'],
    category: 'free-software'
  },
  {
    id: 'jyxsj',
    url: 'https://xsj.ora-san.org/',
    image: 'images/jyxsj.webp',
    tags: ['Game', 'STG', 'Danmaku'],
    category: 'game'
  },
  {
    id: 'qtFluentWidgets',
    url: 'https://github.com/Fairy-Oracle-Sanctuary/Qt-Fluent-Widgets',
    image: 'images/qtFluentWidgets.webp',
    tags: ['C++', 'Qt', 'UI'],
    category: 'ui'
  },
  {
    id: 'pysideFluentWidgetsPro',
    url: 'https://github.com/Fairy-Oracle-Sanctuary/PySide6-Fluent-Widgets-Pro',
    image: 'images/pysideFluentWidgetsPro.webp',
    tags: ['Python', 'PySide6', 'UI'],
    category: 'ui'
  },
  {
    id: 'neoBotFramework',
    url: 'https://github.com/Fairy-Oracle-Sanctuary/NEO-Bot-Framework',
    image: 'images/neoBotFramework.webp',
    tags: ['Framework', 'Automation', 'TypeScript'],
    category: 'bot'
  },
  {
    id: "EX-FMBE-simulator",
    url: "https://github.com/Fairy-Oracle-Sanctuary/EX-FMBE-simulator",
    image: 'images/EX-FMBE-simulator.webp',
    tags: ["simulator", "Minecraft", "Command"],
    category: 'minecraft'
  },
  {
    id: "BB-CVT-FMBE",
    url: "https://github.com/Fairy-Oracle-Sanctuary/BB-CVT-FMBE",
    image: 'images/BB-CVT-FMBE.webp',
    tags: ["simulator", "Minecraft", "Command"],
    category: 'minecraft'
  },
  {
    id: "FMBE-Hub",
    url: "https://github.com/Fairy-Oracle-Sanctuary/FMBE-Hub",
    image: 'images/FMBE-Hub.webp',
    tags: ["Minecraft", "Command"],
    category: 'minecraft'
  },
  {
    id: "Touhou-Chabangeki-Collect",
    url: "https://github.com/Fairy-Oracle-Sanctuary/Touhou-Chabangeki-Collect",
    image: 'images/Touhou-Chabangeki-Collect.webp',
    tags: ["Touhou"],
    category: 'touhou'
  },
  {
    id: "Touhou-translate",
    url: "https://github.com/Fairy-Oracle-Sanctuary/Touhou-translate",
    image: 'https://res.cloudinary.com/do6rggmy6/image/upload/v1779107041/%E6%98%9F%E6%9C%88%E5%A4%9C_xasjdm.jpg',
    tags: ["Touhou"],
    category: 'touhou'
  }
];

const projectCategories = [
  { id: 'free-software', i18nKey: 'projects.category.freeSoftware' },
  { id: 'game', i18nKey: 'projects.category.game' },
  { id: 'bot', i18nKey: 'projects.category.bot' },
  { id: 'ui', i18nKey: 'projects.category.ui' },
  { id: 'touhou', i18nKey: 'projects.category.touhou' },
  { id: 'minecraft', i18nKey: 'projects.category.minecraft' }
];

// GitHub icon SVG
const githubIconSVG = `<svg class="github-icon" viewBox="0 0 24 24" fill="currentColor">
  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
</svg>`;

// Render projects
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const isAllProjectsPage = document.querySelector('.all-projects-page') !== null;

  const createCardHtml = (project) => {
    const imageHtml = project.image
      ? `<div class="project-image-wrapper"><img class="project-image" src="${project.image}" alt="${project.id}" loading="lazy" decoding="async"></div>`
      : `<div class="project-image-wrapper"><div class="project-image-fallback" style="display: flex;">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
        </div></div>`;
    return `
    <a href="${project.url}" target="_blank" class="project-card">
      ${imageHtml}
      <div class="project-content">
        <div class="project-header">
          <h3 class="project-title" data-i18n="projects.items.${project.id}.name">${messages[currentLocale][`projects.items.${project.id}.name`] || project.id}</h3>
          ${githubIconSVG}
        </div>
        <p class="project-description" data-i18n="projects.items.${project.id}.desc">${messages[currentLocale][`projects.items.${project.id}.desc`] || ''}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    </a>
  `;
  };

  if (isAllProjectsPage) {
    // Render by categories
    grid.innerHTML = projectCategories.map(cat => {
      const catProjects = projectsData.filter(p => p.category === cat.id);
      if (catProjects.length === 0) return ''; // Skip empty categories
      
      return `
        <div class="project-category-section">
          <h2 class="project-category-title" data-i18n="${cat.i18nKey}">${messages[currentLocale][cat.i18nKey] || cat.id}</h2>
          <div class="projects-subgrid">
            ${catProjects.map(createCardHtml).join('')}
          </div>
        </div>
      `;
    }).join('');
    
    // Add grid styling to subgrids
    grid.style.display = 'block'; // the parent container becomes a block wrapper

    // Attach search logic
    const searchInput = document.getElementById('projectSearch');
    const noResultsEl = document.getElementById('no-results');
    
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        let anyVisible = false;

        // Iterate through all category sections
        const categorySections = grid.querySelectorAll('.project-category-section');
        categorySections.forEach(section => {
          let visibleInCategory = false;
          const cards = section.querySelectorAll('.project-card');

          cards.forEach(card => {
            const title = card.querySelector('.project-title').textContent.toLowerCase();
            const desc = card.querySelector('.project-description').textContent.toLowerCase();
            const tags = Array.from(card.querySelectorAll('.tag')).map(t => t.textContent.toLowerCase());
            
            const isMatch = title.includes(query) || desc.includes(query) || tags.some(tag => tag.includes(query));
            
            if (isMatch) {
              card.style.display = 'flex';
              visibleInCategory = true;
              anyVisible = true;
            } else {
              card.style.display = 'none';
            }
          });

          // Hide category header if no projects match in this category
          section.style.display = visibleInCategory ? 'block' : 'none';
        });

        // Show/hide no results message
        if (noResultsEl) {
          noResultsEl.style.display = anyVisible || query === '' ? 'none' : 'block';
        }
      });
    }
  } else {
    // Render flat list
    grid.innerHTML = projectsData.slice(0, 6).map(createCardHtml).join('');
    // Ensure parent is grid
    grid.style.display = '';
  }

  // Re-observe new cards for animation
  document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
  });
}

// Internationalization messages
const messages = {
  en: {
    "nav.values": "Values",
    "nav.projects": "Projects",
    "nav.contributors": "Contributors",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "Tianjige (Fairy Oracle Sanctuary) is a developer collective with the spirit of free software at its core and open-source collaboration as its method, and also a Touhou Project fan circle.",
    "hero.exploreButton": "Explore Repositories",
    "hero.manifestoButton": "Our Manifesto",
    "hero.discordButton": "Join Discord",
    "hero.sponsorButton": "Sponsor Us",
    "values.codeFree.title": "Code is Free",
    "values.codeFree.description": "We prefer Copyleft licenses such as GPL or AGPL to ensure that software grants freedom to users rather than depriving them of it.",
    "values.peopleMatter.title": "People Matter",
    "values.peopleMatter.description": "Regardless of background, we value the code and the person behind it. No hate, only growth.",
    "values.purePassion.title": "Pure Passion",
    "values.purePassion.description": "We are willing to share what we create with you without prerequisites or expectations of anything in return.",
    "projects.title": "Core Repositories",
    "projects.subtitle": "A glimpse into our sanctuary's digital output.",
    "projects.viewAll": "View all projects",
    "projects.exploreMore": "Project Details",
    "projects.backHome": "← Back Home",
    "projects.searchPlaceholder": "Search projects by name or tag...",
    "projects.noResults": "No projects found matching your criteria.",
    "projects.category.freeSoftware": "Free Software",
    "projects.category.game": "Games",
    "projects.category.bot": "Bot Frameworks",
    "projects.category.ui": "UI Components",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Minecraft Tools",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "A Touhou-like doujin STG game.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "A fluent design component library for Qt/PySide6.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "A fluent design component library for PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Video localization assistant with project management, subtitle extraction, video downloading, AI translation, and video encoding.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "FFmpeg-powered batch video processing with a visual task queue, advanced encoding parameters, and 12 built-in tools.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "A modern, high-performance bot framework.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Minecraft Bedrock Edition FMBE simulator.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Minecraft Bedrock Edition model converter.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "A collection of FMBE tools for Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "A collection website for Touhou Project tea-time dramas.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "A translation and repost project for Touhou Project tea-time dramas.",
    "contributors.title": "Contributors",
    "contributors.subtitle": "The people who make it all possible.",
    "contributors.supportersTitle": "Friends & Supporters",
    "contributors.supportersSubtitle": "Those who share our spirit, even without code.",
    "contributors.sponsorsTitle": "Sponsors",
    "contributors.sponsorsSubtitle": "Those who support us on Afdian (爱发电) — thank you for keeping us going.",
    "contributors.sponsorsEmpty": "No sponsors yet. Be the first to support us on Afdian!",
    "contributors.thanksTitle": "Special Thanks",
    "contributors.thanksSubtitle": "Organizations and communities that inspire and support us.",
    "footer.quote": '"Connect the world, connect every person who believes in freedom and goodwill."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifesto",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  zh: {
    "nav.values": "价值观",
    "nav.projects": "项目",
    "nav.contributors": "贡献者",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) 是一个以自由软件精神为内核、以开源协作为方式的开发者团体&东方Project同人社团。",
    "hero.exploreButton": "探索仓库",
    "hero.manifestoButton": "阅读简章",
    "hero.discordButton": "加入 Discord",
    "hero.sponsorButton": "赞助我们",
    "values.codeFree.title": "代码自由",
    "values.codeFree.description": "我们倾向于使用 GPL 或 AGPL 等 Copyleft 许可证，确保软件赋予用户自由，而非剥夺自由。",
    "values.peopleMatter.title": "以人为本",
    "values.peopleMatter.description": "无论贡献者是新手还是老手、来自哪个国家、说什么语言——在代码面前，我们只认代码本身。",
    "values.purePassion.title": "纯粹热爱",
    "values.purePassion.description": "我们愿意把自己创造的东西分享给你，不设前提，不求回报。",
    "projects.title": "核心仓库",
    "projects.subtitle": "一窥我们的数字产出。",
    "projects.viewAll": "查看全部项目",
    "projects.exploreMore": "项目详情",
    "projects.backHome": "← 返回首页",
    "projects.searchPlaceholder": "按名称或标签搜索项目...",
    "projects.noResults": "没有找到符合条件的项目。",
    "projects.category.freeSoftware": "自由软件",
    "projects.category.game": "游戏作品",
    "projects.category.bot": "机器人框架",
    "projects.category.ui": "UI 组件 / 界面库",
    "projects.category.touhou": "东方 Project",
    "projects.category.minecraft": "Minecraft 游戏工具",
    "projects.items.jyxsj.name": "界域新识界",
    "projects.items.jyxsj.desc": "东方类同人 STG 游戏。",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "适用于 Qt 的 Fluent Design 组件库。",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "适用于 PySide6 的 Fluent Design 组件库。",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "视频汉化辅助工具，支持项目管理、视频下载、字幕提取、AI 翻译、视频压制。",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "基于 FFmpeg 的批量视频处理工具，提供可视化任务队列、高级编码参数与 12 个内置工具。",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "现代化、高性能的机器人框架。",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Minecraft 基岩版FMBE模拟器。",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Minecraft 基岩版模型转换器。",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Minecraft 基岩版FMBE工具合集。",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "东方Project茶番剧整合网站。",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "东方Project茶番剧翻译转载计划。",
    "contributors.title": "贡献者",
    "contributors.subtitle": "让一切成为可能的人们",
    "contributors.supportersTitle": "朋友与支持者",
    "contributors.supportersSubtitle": "即便没有代码贡献，也与我们精神同在",
    "contributors.sponsorsTitle": "赞助名单",
    "contributors.sponsorsSubtitle": "通过爱发电支持我们的朋友们，感谢你们让我们继续前行。",
    "contributors.sponsorsEmpty": "还没有赞助者，要不要来当第一个？",
    "contributors.thanksTitle": "特别感谢",
    "contributors.thanksSubtitle": "启发和支持我们的组织与社区",
    "footer.quote": '"连接世界，连接每一个相信自由与善意的人。"',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "爱发电",
    "footer.manifesto": "简章",
    "footer.copyright": "🄯 {year} 天机阁"
  },
  ja: {
    "nav.values": "価値",
    "nav.projects": "プロジェクト",
    "nav.contributors": "貢献者",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) は、自由ソフトウェアの精神を核とし、オープンソースのコラボレーションを手法とする開発者集団であり、東方Project同人サークルでもあります。",
    "hero.exploreButton": "リポジトリを探索",
    "hero.manifestoButton": "私たちのマニフェスト",
    "hero.discordButton": "Discord に参加",
    "hero.sponsorButton": "スポンサーになる",
    "values.codeFree.title": "コードは自由",
    "values.codeFree.description": "私たちは、ソフトウェアがユーザーから自由を奪うのではなく、自由を与えることを保証するために、GPLやAGPLなどのコピーレフト・ライセンスを好みます。",
    "values.peopleMatter.title": "人が大切",
    "values.peopleMatter.description": "背景に関わらず、私たちはコードとその背後にいる人を大切にします。憎しみはなく、成長だけがあります。",
    "values.purePassion.title": "純粋な情熱",
    "values.purePassion.description": "私たちは、前提条件や見返りを期待することなく、私たちが創り出したものをあなたと共有することを厭いません。",
    "projects.title": "コアリポジトリ",
    "projects.subtitle": "私たちのサンクチュアリのデジタル成果物を垣間見ることができます。",
    "projects.viewAll": "すべてのプロジェクトを表示",
    "projects.exploreMore": "プロジェクト詳細",
    "projects.backHome": "← ホームに戻る",
    "projects.searchPlaceholder": "名前やタグでプロジェクトを検索...",
    "projects.noResults": "条件に一致するプロジェクトは見つかりませんでした。",
    "projects.category.freeSoftware": "フリーソフトウェア",
    "projects.category.game": "ゲーム",
    "projects.category.bot": "ボットフレームワーク",
    "projects.category.ui": "UIコンポーネント",
    "projects.category.touhou": "東方Project",
    "projects.category.minecraft": "Minecraft ツール",
    "projects.items.jyxsj.name": "界域新識界 (Another Area & Arcknowledge)",
    "projects.items.jyxsj.desc": "東方系同人STGゲーム。",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Qt 用の Fluent Design コンポーネント ライブラリ。",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "PySide6 用の Fluent Design コンポーネント ライブラリ。",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "ビデオのローカライズを支援するツール。プロジェクト管理、ビデオのダウンロード、字幕の抽出、AI 翻訳、ビデオのエンコードをサポートします。",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "FFmpeg によるバッチ動画処理ツール。ビジュアルなタスク キュー、高度なエンコード パラメータ、12 の内蔵ツールを備えています。",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "モダンで高性能なボットフレームワーク。",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Minecraft Bedrock Edition FMBE シミュレーター。",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Minecraft Bedrock Edition モデルコンバーター。",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Minecraft Bedrock Edition向けFMBEツール集。",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "東方Project茶番劇まとめサイト。",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "東方Project茶番劇翻訳・転載プロジェクト。",
    "contributors.title": "貢献者",
    "contributors.subtitle": "すべてを可能にする人々。",
    "contributors.supportersTitle": "友人 ＆ サポーター",
    "contributors.supportersSubtitle": "コードがなくても私たちの精神を共有する人々。",
    "contributors.sponsorsTitle": "スポンサー",
    "contributors.sponsorsSubtitle": "愛発電 (Afdian) で支援してくださる皆さん、ありがとうございます。",
    "contributors.sponsorsEmpty": "まだスポンサーはいません。最初のスポンサーになりませんか？",
    "contributors.thanksTitle": "スペシャルサンクス",
    "contributors.thanksSubtitle": "私たちにインスピレーションとサポートを与えてくれる組織とコミュニティ。",
    "footer.quote": '“世界を繋ぎ、自由と善意を信じるすべての人を繋ぐ。”',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "マニフェスト",
    "footer.copyright": "🄯 {year} 天机阁 (Fairy Oracle Sanctuary)"
  },
  ko: {
    "nav.values": "가치",
    "nav.projects": "프로젝트",
    "nav.contributors": "기여자",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "천기각 (Fairy Oracle Sanctuary)은 자유 소프트웨어 정신을 핵심으로 하고 오픈 소스 협업을 방법으로 하는 개발자 집단이자 동방Project 동인 서클이기도 합니다.",
    "hero.exploreButton": "저장소 탐색",
    "hero.manifestoButton": "우리의 매니페스토",
    "hero.discordButton": "Discord 참여",
    "hero.sponsorButton": "후원하기",
    "values.codeFree.title": "코드는 자유",
    "values.codeFree.description": "우리는 소프트웨어가 사용자에게 자유를 박탈하는 것이 아니라 자유를 보장하기 위해 GPL 또는 AGPL과 같은 카피레프트 라이선스를 선호합니다.",
    "values.peopleMatter.title": "사람이 중요",
    "values.peopleMatter.description": "배경에 상관없이 우리는 코드와 그 뒤에 있는 사람을 소중히 여깁니다. 증오는 없고 성장만 있습니다.",
    "values.purePassion.title": "순수한 열정",
    "values.purePassion.description": "우리는 어떠한 전제 조건이나 보답에 대한 기대 없이 우리가 만든 것을 여러분과 공유할 준비가 되어 있습니다.",
    "projects.title": "핵심 저장소",
    "projects.subtitle": "우리 성역의 디지털 결과물을 살짝 엿보세요.",
    "projects.viewAll": "모든 프로젝트 보기",
    "projects.exploreMore": "프로젝트 세부 정보",
    "projects.backHome": "← 홈으로 돌아가기",
    "projects.searchPlaceholder": "이름이나 태그로 프로젝트 검색...",
    "projects.noResults": "조건에 맞는 프로젝트를 찾을 수 없습니다.",
    "projects.category.freeSoftware": "자유 소프트웨어",
    "projects.category.game": "게임",
    "projects.category.bot": "봇 프레임워크",
    "projects.category.ui": "UI 구성 요소",
    "projects.category.touhou": "동방 프로젝트",
    "projects.category.minecraft": "Minecraft 도구",
    "projects.items.jyxsj.name": "계역신식계 (Another Area & Arcknowledge)",
    "projects.items.jyxsj.desc": "동방풍 동인 STG 게임.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Qt용 Fluent Design 구성 요소 라이브러리.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "PySide6용 Fluent Design 구성 요소 라이브러리.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "프로젝트 관리, 비디오 다운로드, 자막 추출, AI 번역 및 비디오 인코딩을 지원하는 비디오 현지화 도구입니다.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "시각적 작업 대기열, 고급 인코딩 매개변수 및 12개의 내장 도구를 갖춘 FFmpeg 기반 일괄 비디오 처리 도구입니다.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "현대적이고 고성능의 봇 프레임워크.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "마인크래프트 베드락 에디션 FMBE 시뮬레이터.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "마인크래프트 베드락 에디션 모델 변환기.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "마인크래프트 베드락 에디션용 FMBE 도구 모음집입니다.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "동방 프로젝트 차반극 통합 웹사이트입니다.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "동방 프로젝트 차반극 번역 및 재게시 프로젝트입니다.",
    "contributors.title": "기여자",
    "contributors.subtitle": "이 모든 것을 가능하게 하는 사람들.",
    "contributors.supportersTitle": "친구 및 후원자",
    "contributors.supportersSubtitle": "코드 없이도 우리의 정신을 공유하는 사람들.",
    "contributors.sponsorsTitle": "스폰서",
    "contributors.sponsorsSubtitle": "아프디안(Afdian)으로 지원해 주시는 분들, 계속 나아갈 수 있게 해주셔서 감사합니다.",
    "contributors.sponsorsEmpty": "아직 스폰서가 없습니다. Afdian에서 첫 번째로 후원해 주세요!",
    "contributors.thanksTitle": "특별 감사",
    "contributors.thanksSubtitle": "우리에게 영감과 지지를 주는 조직과 커뮤니티.",
    "footer.quote": '“세상을 연결하고, 자유와 선의를 믿는 모든 사람을 연결합니다.”',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "매니페스토",
    "footer.copyright": "🄯 {year} 천기각 (Fairy Oracle Sanctuary)"
  },
  fr: {
    "nav.values": "Valeurs",
    "nav.projects": "Projets",
    "nav.contributors": "Contributeurs",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) est un collectif de développeurs dont le noyau est l’esprit du logiciel libre et la méthode est la collaboration open source, et c’est aussi un cercle de fans de Touhou Project.",
    "hero.exploreButton": "Explorer les dépôts",
    "hero.manifestoButton": "Notre manifeste",
    "hero.discordButton": "Rejoindre Discord",
    "hero.sponsorButton": "Nous soutenir",
    "values.codeFree.title": "Le code est libre",
    "values.codeFree.description": "Nous privilégions les licences Copyleft telles que GPL ou AGPL pour garantir que les logiciels confèrent la liberté aux utilisateurs plutôt que de les en priver.",
    "values.peopleMatter.title": "Les gens comptent",
    "values.peopleMatter.description": "Peu importe le parcours, nous valorisons le code et la personne derrière. Pas de haine, seulement de la croissance.",
    "values.purePassion.title": "Passion pure",
    "values.purePassion.description": "Nous sommes prêts à partager ce que nous créons avec vous, sans prérequis ni attente de retour.",
    "projects.title": "Dépôts principaux",
    "projects.subtitle": "Un aperçu de la production numérique de notre sanctuaire.",
    "projects.viewAll": "Voir tous les projets",
    "projects.exploreMore": "Détails du projet",
    "projects.backHome": "← Retour à l'accueil",
    "projects.searchPlaceholder": "Rechercher des projets par nom ou tag...",
    "projects.noResults": "Aucun projet trouvé correspondant à vos critères.",
    "projects.category.freeSoftware": "Logiciel Libre",
    "projects.category.game": "Jeux",
    "projects.category.bot": "Frameworks Bot",
    "projects.category.ui": "Composants UI",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Outils Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Un jeu STG doujin de style Touhou.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Une bibliothèque de composants Fluent Design pour Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Une bibliothèque de composants Fluent Design pour PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Assistant de localisation vidéo avec gestion de projet, extraction de sous-titres, téléchargement vidéo, traduction IA et encodage vidéo.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Traitement vidéo par lots propulsé par FFmpeg, avec file de tâches visuelle, paramètres d'encodage avancés et 12 outils intégrés.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Un framework de bot moderne et performant.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Simulateur FMBE pour Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Convertisseur de modèle pour Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Une collection d'outils FMBE pour Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Un site de collection de dramas théâtraux Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Un projet de traduction et de republication de dramas théâtraux Touhou Project.",
    "contributors.title": "Contributeurs",
    "contributors.subtitle": "Ceux qui rendent tout cela possible.",
    "contributors.supportersTitle": "Amis & Soutiens",
    "contributors.supportersSubtitle": "Ceux qui partagent notre esprit, même sans code.",
    "contributors.sponsorsTitle": "Sponsors",
    "contributors.sponsorsSubtitle": "Ceux qui nous soutiennent sur Afdian — merci de nous aider à continuer.",
    "contributors.sponsorsEmpty": "Pas encore de sponsors. Soyez le premier à nous soutenir sur Afdian !",
    "contributors.thanksTitle": "Remerciements spéciaux",
    "contributors.thanksSubtitle": "Organisations et communautés qui nous inspirent et nous soutiennent.",
    "footer.quote": '"Connecter le monde, connecter chaque personne qui croit en la liberté et la bonne volonté."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifeste",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  es: {
    "nav.values": "Valores",
    "nav.projects": "Proyectos",
    "nav.contributors": "Colaboradores",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) es un colectivo de desarrolladores con el espíritu del software libre como núcleo y la colaboración en código abierto como método, y también es un círculo de fans de Touhou Project.",
    "hero.exploreButton": "Explorar repositorios",
    "hero.manifestoButton": "Nuestro manifiesto",
    "hero.discordButton": "Unirse a Discord",
    "hero.sponsorButton": "Patrocinar",
    "values.codeFree.title": "El código es libre",
    "values.codeFree.description": "Preferimos licencias Copyleft como GPL o AGPL para garantizar que el software otorgue libertad a los usuarios en lugar de privarla.",
    "values.peopleMatter.title": "Las personas importan",
    "values.peopleMatter.description": "Sin importar el origen, valoramos el código y a la persona detrás. Sin odio, solo crecimiento.",
    "values.purePassion.title": "Pasión pura",
    "values.purePassion.description": "Estamos dispuestos a compartir lo que creamos contigo, sin requisitos ni expectativas de nada a cambio.",
    "projects.title": "Repositorios principales",
    "projects.subtitle": "Un vistazo a la producción digital de nuestro santuario.",
    "projects.viewAll": "Ver todos los proyectos",
    "projects.exploreMore": "Detalles del proyecto",
    "projects.backHome": "← Volver al inicio",
    "projects.searchPlaceholder": "Buscar proyectos por nombre o etiqueta...",
    "projects.noResults": "No se encontraron proyectos que coincidan con sus criterios.",
    "projects.category.freeSoftware": "Software Libre",
    "projects.category.game": "Juegos",
    "projects.category.bot": "Frameworks de Bots",
    "projects.category.ui": "Componentes de UI",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Herramientas de Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Un juego STG doujin al estilo Touhou.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Una biblioteca de componentes Fluent Design para Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Una biblioteca de componentes Fluent Design para PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Asistente de localización de vídeo con gestión de proyectos, extracción de subtítulos, descarga de vídeo, traducción IA y codificación de vídeo.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Procesamiento de vídeo por lotes con FFmpeg, con cola de tareas visual, parámetros de codificación avanzados y 12 herramientas integradas.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Un framework de bot moderno y de alto rendimiento.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Simulador FMBE para Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Convertidor de modelos para Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Una colección de herramientas FMBE para Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Un sitio web de recopilación de dramas de té de Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Un proyecto de traducción y republicación de dramas de té de Touhou Project.",
    "contributors.title": "Colaboradores",
    "contributors.subtitle": "Las personas que hacen todo posible.",
    "contributors.supportersTitle": "Amigos y colaboradores",
    "contributors.supportersSubtitle": "Quienes comparten nuestro espíritu, incluso sin código.",
    "contributors.sponsorsTitle": "Patrocinadores",
    "contributors.sponsorsSubtitle": "Quienes nos apoyan en Afdian — gracias por ayudarnos a seguir.",
    "contributors.sponsorsEmpty": "Aún no hay patrocinadores. ¡Sé el primero en apoyarnos en Afdian!",
    "contributors.thanksTitle": "Agradecimientos especiales",
    "contributors.thanksSubtitle": "Organizaciones y comunidades que nos inspiran y apoyan.",
    "footer.quote": '"Conectar el mundo, conectar a cada persona que cree en la libertad y la buena voluntad."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifiesto",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  pt: {
    "nav.values": "Valores",
    "nav.projects": "Projetos",
    "nav.contributors": "Colaboradores",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) é um coletivo de desenvolvedores com o espírito do software livre como núcleo e a colaboração em código aberto como método, e também é um círculo de fãs de Touhou Project.",
    "hero.exploreButton": "Explorar repositórios",
    "hero.manifestoButton": "Nosso manifesto",
    "hero.discordButton": "Entrar no Discord",
    "hero.sponsorButton": "Apoie-nos",
    "values.codeFree.title": "O código é livre",
    "values.codeFree.description": "Preferimos licenças Copyleft como GPL ou AGPL para garantir que o software conceda liberdade aos usuários em vez de privá-los dela.",
    "values.peopleMatter.title": "As pessoas importam",
    "values.peopleMatter.description": "Independentemente da origem, valorizamos o código e a pessoa por trás dele. Sem ódio, apenas crescimento.",
    "values.purePassion.title": "Paixão pura",
    "values.purePassion.description": "Estamos dispostos a compartilhar o que criamos com você, sem pré-requisitos ou expectativas de nada em troca.",
    "projects.title": "Repositórios principais",
    "projects.subtitle": "Um vislumbre da produção digital do nosso santuário.",
    "projects.viewAll": "Ver todos os projetos",
    "projects.exploreMore": "Detalhes do projeto",
    "projects.backHome": "← Voltar ao Início",
    "projects.searchPlaceholder": "Buscar projetos por nome ou tag...",
    "projects.noResults": "Nenhum projeto encontrado correspondente aos seus critérios.",
    "projects.category.freeSoftware": "Software Livre",
    "projects.category.game": "Jogos",
    "projects.category.bot": "Frameworks de Bots",
    "projects.category.ui": "Componentes de UI",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Ferramentas do Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Um jogo STG doujin no estilo Touhou.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Uma biblioteca de componentes Fluent Design para Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Uma biblioteca de componentes Fluent Design para PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Assistente de localização de vídeo com gestão de projetos, extração de legendas, download de vídeo, tradução por IA e codificação de vídeo.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Processamento de vídeo em lote com FFmpeg, com fila de tarefas visual, parâmetros de codificação avançados e 12 ferramentas integradas.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Um framework de bot moderno e de alto desempenho.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Simulador FMBE para Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Conversor de modelos para Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Uma coleção de ferramentas FMBE para Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Um site de coleta de dramas de chá do Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Um projeto de tradução e republicação de dramas de chá do Touhou Project.",
    "contributors.title": "Colaboradores",
    "contributors.subtitle": "As pessoas que tornam tudo possível.",
    "contributors.supportersTitle": "Amigos e apoiadores",
    "contributors.supportersSubtitle": "Aqueles que compartilham nosso espírito, mesmo sem código.",
    "contributors.sponsorsTitle": "Patrocinadores",
    "contributors.sponsorsSubtitle": "Aqueles que nos apoiam no Afdian — obrigado por nos manter em frente.",
    "contributors.sponsorsEmpty": "Ainda não há patrocinadores. Seja o primeiro a nos apoiar no Afdian!",
    "contributors.thanksTitle": "Agradecimentos especiais",
    "contributors.thanksSubtitle": "Organizações e comunidades que nos inspiram e apoiam.",
    "footer.quote": '"Conectar o mundo, conectar cada pessoa que acredita na liberdade e na boa vontade."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifesto",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  de: {
    "nav.values": "Werte",
    "nav.projects": "Projekte",
    "nav.contributors": "Mitwirkende",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) ist ein Entwicklerkollektiv mit dem Geist freier Software als Kern und Open-Source-Zusammenarbeit als Methode, und es ist auch ein Touhou Project-Fan-Kreis.",
    "hero.exploreButton": "Repositories erkunden",
    "hero.manifestoButton": "Unser Manifest",
    "hero.discordButton": "Discord beitreten",
    "hero.sponsorButton": "Unterstützen",
    "values.codeFree.title": "Code ist frei",
    "values.codeFree.description": "Wir bevorzugen Copyleft-Lizenzen wie GPL oder AGPL, um sicherzustellen, dass Software den Nutzern Freiheit gewährt, anstatt sie zu entziehen.",
    "values.peopleMatter.title": "Menschen zählen",
    "values.peopleMatter.description": "Unabhängig vom Hintergrund schätzen wir den Code und die Person dahinter. Kein Hass, nur Wachstum.",
    "values.purePassion.title": "Reine Leidenschaft",
    "values.purePassion.description": "Wir sind bereit, das, was wir erschaffen, mit Ihnen zu teilen, ohne Voraussetzungen oder Erwartungen einer Gegenleistung.",
    "projects.title": "Kern-Repositories",
    "projects.subtitle": "Ein Einblick in die digitale Produktion unseres Heiligtums.",
    "projects.viewAll": "Alle Projekte anzeigen",
    "projects.exploreMore": "Projektdetails",
    "projects.backHome": "← Zurück zur Startseite",
    "projects.searchPlaceholder": "Projekte nach Name oder Tag suchen...",
    "projects.noResults": "Keine Projekte gefunden, die Ihren Kriterien entsprechen.",
    "projects.category.freeSoftware": "Freie Software",
    "projects.category.game": "Spiele",
    "projects.category.bot": "Bot Frameworks",
    "projects.category.ui": "UI-Komponenten",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Minecraft-Tools",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Ein Doujin-STG-Spiel im Touhou-Stil.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Eine Fluent-Design-Komponentenbibliothek für Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Eine Fluent-Design-Komponentenbibliothek für PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Video-Lokalisierungsassistent mit Projektverwaltung, Untertitelextraktion, Video-Download, KI-Übersetzung und Video-Kodierung.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "FFmpeg-gestützte Stapelvideoverarbeitung mit visueller Aufgabenwarteschlange, erweiterten Codierungsparametern und 12 integrierten Tools.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Ein modernes, leistungsstarkes Bot-Framework.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "FMBE-Simulator für Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Modellkonverter für Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Eine Sammlung von FMBE-Tools für Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Eine Sammelseite für Touhou-Project-Teezeit-Dramen.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Ein Übersetzungs- und Weiterveröffentlichungsprojekt für Touhou-Project-Teezeit-Dramen.",
    "contributors.title": "Mitwirkende",
    "contributors.subtitle": "Die Menschen, die alles möglich machen.",
    "contributors.supportersTitle": "Freunde & Unterstützer",
    "contributors.supportersSubtitle": "Diejenigen, die unseren Geist teilen, auch ohne Code.",
    "contributors.sponsorsTitle": "Sponsoren",
    "contributors.sponsorsSubtitle": "Diejenigen, die uns auf Afdian unterstützen — danke, dass ihr uns am Laufen haltet.",
    "contributors.sponsorsEmpty": "Noch keine Sponsoren. Unterstützen Sie uns als Erste auf Afdian!",
    "contributors.thanksTitle": "Besonderer Dank",
    "contributors.thanksSubtitle": "Organisationen und Gemeinschaften, die uns inspirieren und unterstützen.",
    "footer.quote": '"Die Welt verbinden, jeden Menschen verbinden, der an Freiheit und guten Willen glaubt."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifest",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  hi: {
    "nav.values": "मूल्य",
    "nav.projects": "परियोजनाएँ",
    "nav.contributors": "योगदानकर्ता",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) एक डेवलपर सामूहिक है जिसका मूल स्वतंत्र सॉफ़्टवेयर की भावना है और ओपन-सोर्स सहयोग इसकी विधि है, और यह Touhou Project का एक फैन सर्कल भी है।",
    "hero.exploreButton": "रिपॉजिटरी खोजें",
    "hero.manifestoButton": "हमारा घोषणापत्र",
    "hero.discordButton": "Discord से जुड़ें",
    "hero.sponsorButton": "समर्थन करें",
    "values.codeFree.title": "कोड स्वतंत्र है",
    "values.codeFree.description": "हम GPL या AGPL जैसे कॉपीलेफ्ट लाइसेंस को प्राथमिकता देते हैं ताकि सॉफ्टवेयर उपयोगकर्ताओं को स्वतंत्रता प्रदान करे, न कि छीने।",
    "values.peopleMatter.title": "लोग मायने रखते हैं",
    "values.peopleMatter.description": "पृष्ठभूमि की परवाह किए बिना, हम कोड और उसके पीछे के व्यक्ति को महत्व देते हैं। कोई नफरत नहीं, केवल विकास।",
    "values.purePassion.title": "शुद्ध जुनून",
    "values.purePassion.description": "हम बिना किसी शर्त या बदले की अपेक्षा के अपनी रचनाएँ आपके साथ साझा करने को तैयार हैं।",
    "projects.title": "मुख्य रिपॉजिटरी",
    "projects.subtitle": "हमारे अभयारण्य के डिजिटल आउटपुट की झलक।",
    "projects.viewAll": "सभी परियोजनाएँ देखें",
    "projects.exploreMore": "परियोजना विवरण",
    "projects.backHome": "← होम पर वापस जाएँ",
    "projects.searchPlaceholder": "नाम या टैग द्वारा परियोजनाएँ खोजें...",
    "projects.noResults": "आपके मानदंडों से मेल खाने वाली कोई परियोजना नहीं मिली।",
    "projects.category.freeSoftware": "मुक्त सॉफ़्टवेयर",
    "projects.category.game": "गेम्स",
    "projects.category.bot": "बॉट फ्रेमवर्क",
    "projects.category.ui": "यूआई घटक",
    "projects.category.touhou": "तोहो प्रोजेक्ट",
    "projects.category.minecraft": "Minecraft टूल",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Touhou-शैली का डौजिन STG गेम।",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Qt के लिए Fluent Design घटक पुस्तकालय।",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "PySide6 के लिए Fluent Design घटक पुस्तकालय।",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "परियोजना प्रबंधन, उपशीर्षक निष्कर्षण, वीडियो डाउनलोड, AI अनुवाद और वीडियो एन्कोडिंग के साथ वीडियो स्थानीयकरण सहायक।",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "दृश्य कार्य कतार, उन्नत एन्कोडिंग पैरामीटर और 12 अंतर्निहित उपकरणों के साथ FFmpeg-संचालित बैच वीडियो प्रोसेसिंग।",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "एक आधुनिक, उच्च-प्रदर्शन बॉट ढांचा।",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Minecraft Bedrock Edition FMBE सिम्युलेटर।",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Minecraft Bedrock Edition मॉडल परिवर्तक।",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Minecraft Bedrock Edition के लिए FMBE उपकरणों का एक संग्रह।",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Touhou Project चाय-समय नाटकों का एक संग्रहण वेबसाइट।",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Touhou Project चाय-समय नाटकों का अनुवाद और पुनर्प्रकाशन परियोजना।",
    "contributors.title": "योगदानकर्ता",
    "contributors.subtitle": "वे लोग जो सब कुछ संभव बनाते हैं।",
    "contributors.supportersTitle": "मित्र और समर्थक",
    "contributors.supportersSubtitle": "वे लोग जो बिना कोड के भी हमारी भावना साझा करते हैं।",
    "contributors.sponsorsTitle": "प्रायोजक",
    "contributors.sponsorsSubtitle": "Afdian पर हमारा समर्थन करने वालों, हमें आगे बढ़ाते रहने के लिए धन्यवाद।",
    "contributors.sponsorsEmpty": "अभी कोई प्रायोजक नहीं है। Afdian पर हमारा समर्थन करने वाले पहले बनें!",
    "contributors.thanksTitle": "विशेष आभार",
    "contributors.thanksSubtitle": "संगठन और समुदाय जो हमें प्रेरित और समर्थन देते हैं।",
    "footer.quote": '"दुनिया को जोड़ें, हर उस व्यक्ति को जोड़ें जो स्वतंत्रता और सद्भावना में विश्वास करता है।"',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "घोषणापत्र",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  tl: {
    "nav.values": "Mga Halaga",
    "nav.projects": "Mga Proyekto",
    "nav.contributors": "Mga Kontribyutor",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) ay isang kolektibo ng mga developer na may diwa ng malayang software sa panggitnang at open-source na pakikipagtulungan bilang pamamaraan, at isa rin itong fan circle ng Touhou Project.",
    "hero.exploreButton": "Tuklasin ang mga repositoryo",
    "hero.manifestoButton": "Aming Manifesto",
    "hero.discordButton": "Sumali sa Discord",
    "hero.sponsorButton": "Suportahan",
    "values.codeFree.title": "Ang code ay libre",
    "values.codeFree.description": "Mas pinapaboran namin ang mga lisensyang Copyleft tulad ng GPL o AGPL upang matiyak na ang software ay nagbibigay ng kalayaan sa mga gumagamit sa halip na kunin ito.",
    "values.peopleMatter.title": "Mahalaga ang mga tao",
    "values.peopleMatter.description": "Hindi alintana ang pinagmulan, pinahahalagahan namin ang code at ang tao sa likod nito. Walang pagkapoot, paglago lamang.",
    "values.purePassion.title": "Dalisay na pagpapahalaga",
    "values.purePassion.description": "Handa kaming ibahagi ang aming mga likha sa inyo nang walang kinakailangan o inaasahang kapalit.",
    "projects.title": "Pangunahing mga repositoryo",
    "projects.subtitle": "Isang sulyap sa digital na output ng aming dambana.",
    "projects.viewAll": "Tingnan ang lahat ng proyekto",
    "projects.exploreMore": "Mga Detalye ng Proyekto",
    "projects.backHome": "← Bumalik sa Home",
    "projects.searchPlaceholder": "Maghanap ng mga proyekto sa pamamagitan ng pangalan o tag...",
    "projects.noResults": "Walang nahanap na proyekto na tumutugma sa iyong pamantayan.",
    "projects.category.freeSoftware": "Libreng Software",
    "projects.category.game": "Mga Laro",
    "projects.category.bot": "Mga Bot Framework",
    "projects.category.ui": "Mga Component ng UI",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Mga Tool sa Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Isang Touhou-style na doujin STG na laro.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Isang library ng bahagi ng Fluent Design para sa Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Isang library ng bahagi ng Fluent Design para sa PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Katulong sa lokalizasyon ng video na may pamamahala ng proyekto, pagkuha ng subtitle, pag-download ng video, pagsasalin ng AI, at pag-encode ng video.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Pagproseso ng batch na video na pinapagana ng FFmpeg, na may visual task queue, advanced encoding parameters, at 12 built-in na tool.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Isang moderno at mataas na pagganap na bot framework.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "FMBE simulator para sa Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Modelong converter para sa Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Isang koleksyon ng mga tool na FMBE para sa Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Isang website na nagkakolekta ng mga drama ng tsaa ng Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Isang proyekto sa pagsasalin at muling paglalathala ng mga drama ng tsaa ng Touhou Project.",
    "contributors.title": "Mga Kontribyutor",
    "contributors.subtitle": "Ang mga taong nagpapaging posible sa lahat.",
    "contributors.supportersTitle": "Mga kaibigan at tagasuporta",
    "contributors.supportersSubtitle": "Ang mga nagbabahagi ng aming diwa, kahit walang code.",
    "contributors.sponsorsTitle": "Mga sponsor",
    "contributors.sponsorsSubtitle": "Sa mga sumusuporta sa amin sa Afdian — salamat sa patuloy na suporta.",
    "contributors.sponsorsEmpty": "Wala pang sponsor. Maging unang sumuporta sa amin sa Afdian!",
    "contributors.thanksTitle": "Espesyal na pasasalamat",
    "contributors.thanksSubtitle": "Mga organisasyon at komunidad na nagbibigay inspirasyon at suporta sa amin.",
    "footer.quote": '"Iugnay ang mundo, iugnay ang bawat taong naniniwala sa kalayaan at mabuting kalooban."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Manifesto",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  vi: {
    "nav.values": "Giá trị",
    "nav.projects": "Dự án",
    "nav.contributors": "Người đóng góp",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) là một tập thể nhà phát triển lấy tinh thần phần mềm tự do làm cốt lõi và hợp tác mã nguồn mở làm phương pháp, và cũng là một nhóm fan của Touhou Project.",
    "hero.exploreButton": "Khám phá kho lưu trữ",
    "hero.manifestoButton": "Tuyên ngôn của chúng tôi",
    "hero.discordButton": "Tham gia Discord",
    "hero.sponsorButton": "Ủng hộ",
    "values.codeFree.title": "Mã là tự do",
    "values.codeFree.description": "Chúng tôi ưu tiên các giấy phép Copyleft như GPL hoặc AGPL để đảm bảo phần mềm mang lại sự tự do cho người dùng thay vì tước đoạt.",
    "values.peopleMatter.title": "Con người quan trọng",
    "values.peopleMatter.description": "Bất kể xuất thân, chúng tôi trân trọng mã và con người phía sau nó. Không thù hận, chỉ có phát triển.",
    "values.purePassion.title": "Đam mê thuần khiết",
    "values.purePassion.description": "Chúng tôi sẵn sàng chia sẻ những gì tạo ra với bạn, không điều kiện, không kỳ vọng trả lại.",
    "projects.title": "Kho lưu trữ chính",
    "projects.subtitle": "Một cái nhìn thoáng qua về sản phẩm kỹ thuật số của thánh địa chúng tôi.",
    "projects.viewAll": "Xem tất cả dự án",
    "projects.exploreMore": "Chi tiết dự án",
    "projects.backHome": "← Trở về Trang chủ",
    "projects.searchPlaceholder": "Tìm kiếm dự án theo tên hoặc thẻ...",
    "projects.noResults": "Không tìm thấy dự án nào phù hợp với tiêu chí của bạn.",
    "projects.category.freeSoftware": "Phần mềm tự do",
    "projects.category.game": "Trò chơi",
    "projects.category.bot": "Framework Bot",
    "projects.category.ui": "Thành phần UI",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Công cụ Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Trò chơi STG doujin phong cách Touhou.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Thư viện thành phần Fluent Design cho Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Thư viện thành phần Fluent Design cho PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Trợ giúp bản địa hóa video với quản lý dự án, trích xuất phụ đề, tải video, dịch AI và mã hóa video.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Xử lý video hàng loạt dựa trên FFmpeg, với hàng đợi tác vụ trực quan, tham số mã hóa nâng cao và 12 công cụ tích hợp.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Một framework bot hiện đại, hiệu suất cao.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Trình mô phỏng FMBE cho Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Trình chuyển đổi mô hình cho Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Bộ sưu tập công cụ FMBE cho Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Trang web tổng hợp trà hiệu kịch Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Dự án dịch thuật và tái đăng tải trà hiệu kịch Touhou Project.",
    "contributors.title": "Người đóng góp",
    "contributors.subtitle": "Những người làm cho mọi thứ trở nên khả thi.",
    "contributors.supportersTitle": "Bạn bè và người ủng hộ",
    "contributors.supportersSubtitle": "Những người chia sẻ tinh thần của chúng tôi, ngay cả khi không có mã.",
    "contributors.sponsorsTitle": "Nhà tài trợ",
    "contributors.sponsorsSubtitle": "Cảm ơn những người đã ủng hộ chúng tôi trên Afdian, giúp chúng tôi tiếp tục.",
    "contributors.sponsorsEmpty": "Chưa có nhà tài trợ nào. Hãy là người đầu tiên ủng hộ chúng tôi trên Afdian!",
    "contributors.thanksTitle": "Lời cảm ơn đặc biệt",
    "contributors.thanksSubtitle": "Các tổ chức và cộng đồng truyền cảm hứng và hỗ trợ chúng tôi.",
    "footer.quote": '"Kết nối thế giới, kết nối mỗi người tin vào tự do và thiện chí."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Tuyên ngôn",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  },
  ru: {
    "nav.values": "Ценности",
    "nav.projects": "Проекты",
    "nav.contributors": "Участники",
    "hero.title": 'Connect The World with <span class="accent underline">Goodwill</span>',
    "hero.description": "天机阁 (Fairy Oracle Sanctuary) — это коллектив разработчиков, чьим стержнем является дух свободного ПО, а методом — сотрудничество в открытом исходном коде, и это также фэндомный круг Touhou Project.",
    "hero.exploreButton": "Исследовать репозитории",
    "hero.manifestoButton": "Наш манифест",
    "hero.discordButton": "Присоединиться к Discord",
    "hero.sponsorButton": "Поддержать",
    "values.codeFree.title": "Код свободен",
    "values.codeFree.description": "Мы предпочитаем лицензии Copyleft, такие как GPL или AGPL, чтобы гарантировать, что программное обеспечение даёт пользователям свободу, а не лишает её.",
    "values.peopleMatter.title": "Люди важны",
    "values.peopleMatter.description": "Независимо от происхождения, мы ценим код и человека за ним. Никакой ненависти, только рост.",
    "values.purePassion.title": "Чистая страсть",
    "values.purePassion.description": "Мы готовы делиться тем, что создаём, без предварительных условий и ожиданий чего-либо взамен.",
    "projects.title": "Основные репозитории",
    "projects.subtitle": "Краткий обзор цифровых достижений нашего святилища.",
    "projects.viewAll": "Смотреть все проекты",
    "projects.exploreMore": "Детали проекта",
    "projects.backHome": "← На главную",
    "projects.searchPlaceholder": "Поиск проектов по имени или тегу...",
    "projects.noResults": "Проекты, соответствующие вашим критериям, не найдены.",
    "projects.category.freeSoftware": "Свободное ПО",
    "projects.category.game": "Игры",
    "projects.category.bot": "Фреймворки для ботов",
    "projects.category.ui": "UI компоненты",
    "projects.category.touhou": "Touhou Project",
    "projects.category.minecraft": "Инструменты Minecraft",
    "projects.items.jyxsj.name": "Another Area & Arcknowledge",
    "projects.items.jyxsj.desc": "Додзин-STG игра в стиле Touhou.",
    "projects.items.qtFluentWidgets.name": "Qt-Fluent-Widgets",
    "projects.items.qtFluentWidgets.desc": "Библиотека компонентов Fluent Design для Qt.",
    "projects.items.pysideFluentWidgetsPro.name": "PySide6-Fluent-Widgets-Pro",
    "projects.items.pysideFluentWidgetsPro.desc": "Библиотека компонентов Fluent Design для PySide6.",
    "projects.items.kekkaiWorkshop.name": "Kekkai Workshop",
    "projects.items.kekkaiWorkshop.desc": "Помощник локализации видео с управлением проектами, извлечением субтитров, загрузкой видео, ИИ-переводом и кодированием видео.",
    "projects.items.easypeg.name": "Easy FFmpeg",
    "projects.items.easypeg.desc": "Пакетная обработка видео на базе FFmpeg с визуальной очередью задач, расширенными параметрами кодирования и 12 встроенными инструментами.",
    "projects.items.neoBotFramework.name": "NEO-Bot-Framework",
    "projects.items.neoBotFramework.desc": "Современный, высокопроизводительный фреймворк для ботов.",
    "projects.items.EX-FMBE-simulator.name": "EX-FMBE-simulator",
    "projects.items.EX-FMBE-simulator.desc": "Симулятор FMBE для Minecraft Bedrock Edition.",
    "projects.items.BB-CVT-FMBE.name": "BB-CVT-FMBE",
    "projects.items.BB-CVT-FMBE.desc": "Конвертер моделей для Minecraft Bedrock Edition.",
    "projects.items.FMBE-Hub.name": "FMBE-Hub",
    "projects.items.FMBE-Hub.desc": "Набор инструментов FMBE для Minecraft Bedrock Edition.",
    "projects.items.Touhou-Chabangeki-Collect.name": "Touhou-Chabangeki-Collect",
    "projects.items.Touhou-Chabangeki-Collect.desc": "Сайт-коллекция чайных драм Touhou Project.",
    "projects.items.Touhou-translate.name": "Touhou-translate",
    "projects.items.Touhou-translate.desc": "Проект по переводу и репосту чайных драм Touhou Project.",
    "contributors.title": "Участники",
    "contributors.subtitle": "Люди, которые делают всё возможным.",
    "contributors.supportersTitle": "Друзья и сторонники",
    "contributors.supportersSubtitle": "Те, кто разделяет наш дух, даже без кода.",
    "contributors.sponsorsTitle": "Спонсоры",
    "contributors.sponsorsSubtitle": "Тем, кто поддерживает нас на Afdian — спасибо, что помогаете нам двигаться дальше.",
    "contributors.sponsorsEmpty": "Спонсоров пока нет. Станьте первым, кто поддержит нас на Afdian!",
    "contributors.thanksTitle": "Особая благодарность",
    "contributors.thanksSubtitle": "Организации и сообщества, которые вдохновляют и поддерживают нас.",
    "footer.quote": '"Соединять мир, соединять каждого, кто верит в свободу и добрую волю."',
    "footer.github": "Github",
    "footer.discord": "Discord",
    "footer.afdian": "Afdian",
    "footer.manifesto": "Манифест",
    "footer.copyright": "🄯 {year} Fairy Oracle Sanctuary"
  }
};

// Language names for display
const languageNames = {
  en: "English",
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
  fr: "Français",
  es: "Español",
  pt: "Português",
  de: "Deutsch",
  hi: "हिन्दी",
  tl: "Tagalog",
  vi: "Tiếng Việt",
  ru: "Русский"
};

// Current locale
let currentLocale = 'en';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const navEntry = performance.getEntriesByType?.('navigation')?.[0];
  const isReload = navEntry?.type === 'reload';
  if (isReload && window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  // Set copyright year
  const copyrightEl = document.getElementById('copyright');
  if (copyrightEl) {
    const year = new Date().getFullYear();
    copyrightEl.textContent = messages[currentLocale]["footer.copyright"].replace('{year}', year);
  }

  // Language switcher
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const langSwitcher = langBtn ? langBtn.closest('.language-switcher') : null;
  const currentLangSpan = document.getElementById('currentLang');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navbar = document.querySelector('.navbar');

  const setLangDropdownOpen = (open) => {
    if (!langDropdown || !langBtn) return;
    langDropdown.classList.toggle('show', open);
    langBtn.setAttribute('aria-expanded', String(open));
    if (langSwitcher) langSwitcher.classList.toggle('open', open);
  };

  const closeNavMenu = () => {
    if (!navbar || !navToggle) return;
    navbar.classList.remove('nav-open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    setLangDropdownOpen(false);
  };

  if (navMenu) {
    navMenu.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  }

  if (navToggle && navMenu && navbar) {
    navToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !navbar.classList.contains('nav-open');
      navbar.classList.toggle('nav-open', willOpen);
      navToggle.classList.toggle('open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      if (!willOpen) setLangDropdownOpen(false);
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeNavMenu();
      });
    });
  }

  if (langBtn && langDropdown) {
    // Toggle dropdown
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLangDropdownOpen(!langDropdown.classList.contains('show'));
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
      setLangDropdownOpen(false);
      closeNavMenu();
    });

    // Language option click handlers
    const langOptions = langDropdown.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
      option.addEventListener('click', () => {
        const newLocale = option.dataset.lang;
        if (newLocale !== currentLocale) {
          langOptions.forEach(opt => opt.classList.remove('active'));
          option.classList.add('active');

          currentLocale = newLocale;
          localStorage.setItem('locale', newLocale);

          currentLangSpan.textContent = languageNames[newLocale];
          updateTranslations();
        }
        setLangDropdownOpen(false);
      });
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      closeNavMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setLangDropdownOpen(false);
      closeNavMenu();
    }
  });

  // Detect browser language on first visit
  const savedLocale = localStorage.getItem('locale');
  let detectedLocale = 'en';

  if (savedLocale && messages[savedLocale]) {
    detectedLocale = savedLocale;
  } else {
    const browserLang = navigator.language.split('-')[0];
    if (messages[browserLang]) {
      detectedLocale = browserLang;
    }
  }

  currentLocale = detectedLocale;
  if (currentLangSpan) {
    currentLangSpan.textContent = languageNames[currentLocale];
  }
  if (langDropdown) {
    langDropdown.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === currentLocale);
    });
  }
  updateTranslations();

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');
  
  // Apply saved theme or detect system preference
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // Render projects
  renderProjects();
  // Render contributors
  renderContributors();
  // Render supporters
  renderSupporters();
  // Render thanks
  renderThanks();
  // Render sponsors (Afdian)
  renderSponsors();
  // Particle background
  initParticles();

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const particleCount = 20;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random size between 2px and 6px
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random horizontal position
    particle.style.left = `${Math.random() * 100}%`;
    
    // Random duration between 15s and 25s
    const duration = Math.random() * 10 + 15;
    particle.style.setProperty('--duration', `${duration}s`);
    
    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 200;
    particle.style.setProperty('--drift', `${drift}px`);
    
    // Random delay so they don't all start at once
    particle.style.animationDelay = `${Math.random() * 20}s`;
    
    container.appendChild(particle);
  }
}

const thanksExternalSVG = `<svg class="thanks-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
  <polyline points="15 3 21 3 21 9"/>
  <line x1="10" y1="14" x2="21" y2="3"/>
</svg>`;

function safeHttpUrl(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? trimmed : '';
  } catch (e) {
    return '';
  }
}

// Contributor data - add new contributors here
const contributorsData = [
  { login: "baby2077" },
  { login: "K2cr2O1" },
  { login: "Allah-Ethan" },
  { login: "YaozhengyuSBZWX" },
  { login: "HIllya51" },
  { login: "zhaojinhui114514-coder" },
  { login: "EillesWan" },
  { login: "deldelayredo" },
  { login: "MetallicAllex" },
  { login: "TaiBai52007" },
  { login: "LiFyrid" },
  { login: "Happy2018New" },
  { login: "EasonMDR" },
  { login: "Ms-Yao" },
  { name: "菠萝壹", bilibili: "34367536", image: "images/contributors/dbly.webp" },
];

function renderContributors() {
  const grid = document.getElementById('contributors-grid');
  if (!grid) return;

  grid.innerHTML = contributorsData.map(c => {
    if (c.bilibili) {
      const safeName = escapeHtml(c.name);
      return `
        <a href="https://space.bilibili.com/${encodeURIComponent(c.bilibili)}" target="_blank" rel="noopener noreferrer" class="person-card" data-tooltip="${safeName}">
          <span class="contributor-avatar">
            <img src="${c.image}" alt="${safeName}" loading="lazy" decoding="async" width="60" height="60">
          </span>
          <span class="person-name">${safeName}</span>
        </a>
      `;
    } else {
      const safeLogin = escapeHtml(c.login);
      return `
        <a href="https://github.com/${encodeURIComponent(c.login)}" target="_blank" rel="noopener noreferrer" class="person-card" data-tooltip="${safeLogin}">
          <span class="contributor-avatar">
            <img src="https://avatars.githubusercontent.com/${encodeURIComponent(c.login)}?s=120" alt="${safeLogin}" loading="lazy" decoding="async" width="60" height="60">
          </span>
          <span class="person-name">${safeLogin}</span>
        </a>
      `;
    }
  }).join('');
}

// Supporters data - Discord friends who share our spirit
const supportersData = [
  { name: "AxisesEMG(China)", image: "images/contributors/axisesemg.webp" },
  { name: "Saloth Sar(China)", image: "images/contributors/salothsar.webp" },
  { name: "Pea Smoothie(China)", image: "images/contributors/peasmoothie.webp" },
  { name: "awedwd(China)", image: "images/contributors/awedwd.webp" },
  { name: "AI(China)", image: "images/contributors/ai.webp" },
  { name: "Starry July Sorrow(China)", image: "images/contributors/star.webp" },
  { name: "jeanmajid(Germany)", image: "images/contributors/jeanmajid.webp" },
  { name: "Base(Japan)", image: "images/contributors/base.webp" },
  { name: "Strs2(Japan)", image: "images/contributors/strs2.webp" },
  { name: "Vi(Vietnam)", image: "images/contributors/vi.webp" },
  { name: "pudding(Philippine)", image: "images/contributors/pudding.webp" },
  { name: "jom(Philippine)", image: "images/contributors/jom.webp" },
];

function renderSupporters() {
  const grid = document.getElementById('supporters-grid');
  if (!grid) return;

  grid.innerHTML = supportersData.map(s => {
    const safeFull = escapeHtml(s.name);
    const shortName = escapeHtml(s.name.replace(/\([^)]*\)$/, '').trim());
    return `
      <div class="person-card" data-tooltip="${safeFull}">
        <span class="contributor-avatar">
          <img src="${s.image}" alt="${safeFull}" loading="lazy" decoding="async" width="60" height="60">
        </span>
        <span class="person-name">${shortName}</span>
      </div>
    `;
  }).join('');
}

// Thanks data - organizations and communities we want to thank
const thanksData = [
  { type: "github", name: "YingLunTown & DreamLand Development Group", github: "YingLunTown-DreamLand" },
  { type: "github", name: "Minecraft Muti-Media Organization", github: "TriM-Organization" },
  { type: "github", name: "Command_Simulator", github: "missing244" },
  { type: "community", name: "Bedrock Commands Community", image: "images/teams/bcc.webp" },
  { type: "community", name: "コマンダーの集い", image: "images/teams/japancc.webp" },
  { type: "community", name: "MCBE动画研究室", image: "images/teams/mcbea.webp" },
  { type: "community", name: "萌芽工作室", image: "images/teams/my.webp" },
  { type: "community", name: "海龟壳工作室", image: "images/teams/hgk.webp" },
  { type: "community", name: "幻想入的观测所", image: "images/teams/gcs.webp" },
  { type: "community", name: "观界社", image: "images/teams/guanjieshe.webp" },
];

function renderThanks() {
  const grid = document.getElementById('thanks-grid');
  if (!grid) return;

  grid.innerHTML = thanksData.map(t => {
    const safeName = escapeHtml(t.name);
    if (t.type === 'github') {
      return `
        <a href="https://github.com/${encodeURIComponent(t.github)}" target="_blank" rel="noopener noreferrer" class="thanks-card">
          <img class="thanks-avatar" src="https://avatars.githubusercontent.com/${encodeURIComponent(t.github)}?s=80" alt="${safeName}" loading="lazy" decoding="async" width="36" height="36">
          <span>${safeName}</span>
          ${thanksExternalSVG}
        </a>
      `;
    } else {
      return `
        <div class="thanks-card">
          <img class="thanks-avatar" src="${t.image}" alt="${safeName}" loading="lazy" decoding="async" width="36" height="36">
          <span>${safeName}</span>
        </div>
      `;
    }
  }).join('');
}

// Sponsors - fetched from the Afdian (爱发电) API via the Cloudflare Pages Function /api/sponsors
const AFDIAN_SPONSOR_URL = 'https://ifdian.net/a/Fairy_ora_san';
const SPONSOR_REFRESH_MS = 5 * 60 * 1000;

function renderSponsorSkeletons(grid) {
  grid.innerHTML = Array.from({ length: 4 }, () => `
    <div class="sponsor-skeleton" aria-hidden="true">
      <div class="skeleton-circle"></div>
      <div class="skeleton-line"></div>
    </div>
  `).join('');
}

function renderSponsorGrid(list) {
  const grid = document.getElementById('sponsors-grid');
  if (!grid) return;
  if (!list || !list.length) {
    const text = (messages[currentLocale] && messages[currentLocale]['contributors.sponsorsEmpty']) ||
      'No sponsors yet. Be the first to support us on Afdian!';
    grid.innerHTML = `<div class="sponsors-empty" data-i18n="contributors.sponsorsEmpty">${escapeHtml(text)}</div>`;
    return;
  }
  grid.innerHTML = list.map(s => {
    const safeName = escapeHtml(s.user?.name || 'Sponsor');
    const avatarSrc = safeHttpUrl(s.user?.avatar) || 'images/icon_128X128.png';
    return `
      <a href="${AFDIAN_SPONSOR_URL}" target="_blank" rel="noopener noreferrer" class="person-card" data-tooltip="${safeName}">
        <span class="contributor-avatar">
          <img src="${avatarSrc}" alt="${safeName}" loading="lazy" decoding="async" width="60" height="60">
        </span>
        <span class="person-name">${safeName}</span>
      </a>
    `;
  }).join('');
}

async function renderSponsors() {
  const grid = document.getElementById('sponsors-grid');
  if (!grid) return;

  renderSponsorSkeletons(grid);

  let lastKey = '';
  const update = async (silent) => {
    if (silent && document.hidden) return;
    try {
      const res = await fetch('/api/sponsors');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const list = data && data.data && data.data.list;
      const key = JSON.stringify(list || []);
      if (key === lastKey && lastKey !== '') return;
      lastKey = key;
      renderSponsorGrid(list);
    } catch (e) {
      if (!silent) renderSponsorGrid(null);
    }
  };

  await update(false);
  setInterval(() => update(true), SPONSOR_REFRESH_MS);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Scroll-triggered animations for project cards
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Update all translations
function updateTranslations() {
  // Save locale preference
  localStorage.setItem('locale', currentLocale);

  // Re-render projects with new language
  renderProjects();

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (messages[currentLocale] && messages[currentLocale][key]) {
      // If it's an element that might contain inner HTML like span, preserve it
      if (el.tagName === 'H1' && key === 'hero.title') {
        el.innerHTML = messages[currentLocale][key];
      } else {
        el.textContent = messages[currentLocale][key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (messages[currentLocale] && messages[currentLocale][key]) {
      el.placeholder = messages[currentLocale][key];
    }
  });

  // Update copyright with year
  const copyrightEl = document.getElementById('copyright');
  if (copyrightEl) {
    const year = new Date().getFullYear();
    copyrightEl.textContent = messages[currentLocale]["footer.copyright"].replace('{year}', year);
  }

  // Update html lang attribute
  document.documentElement.lang = currentLocale;
}
