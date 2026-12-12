# asanshi.cn

`asanshi.cn` 是一个关注软件工程实践、AI Agent 系统架构与科技行业实证研究的中文静态站点，采用极简 Editorial 出版风排版。

## 技术栈

- **框架**：[Astro 5](https://astro.build/)（`output: 'static'`，纯静态产物，零客户端框架）
- **内容管理**：Astro Content Collections（Markdown + Zod schema 校验）
- **数学公式渲染**：`remark-math` + `rehype-katex` 构建期静态渲染，KaTeX 样式与字体随站点本地打包（不依赖外部 CDN）
- **排版与样式**：纯原生 CSS（系统中文衬线/无衬线字体栈、纸白底与低饱和墨绿强调色、宽表格横向滚动 + 首列粘性定位、桌面端左侧粘性目录与移动端可折叠目录）
- **运行环境**：Node.js 20+（本机验证版本 `v20.20.2`）

## 目录结构

```text
.
├── astro.config.mjs                 # Astro 静态构建、sitemap、KaTeX 与表格滚动容器配置
├── package.json
├── scripts/
│   └── generate-og.mjs              # 由 og-default.svg 渲染 1200×630 的 OG PNG
├── public/
│   ├── _headers                     # Cloudflare Pages 安全响应头与静态资源缓存策略
│   ├── favicon.svg                  # 站点图标
│   ├── og.png                       # Open Graph / Twitter 卡片图（1200×630 PNG）
│   ├── og-default.svg               # OG PNG 的设计源文件
│   └── robots.txt
└── src/
    ├── content.config.ts            # Content Collections schema 定义
    ├── content/
    │   └── reports/                 # 研究报告 Markdown 源文件
    │       └── 2026-big4-ai-agent-hiring.md
    ├── data/
    │   └── sections.ts              # 站点元数据与专栏配置（数据驱动）
    ├── layouts/
    │   └── BaseLayout.astro         # 全站通用布局、SEO/OG Meta、导航与页脚
    ├── pages/
    │   ├── index.astro              # 首页（/）
    │   ├── about.astro              # 关于页（/about/）
    │   ├── 404.astro                # 404 页面
    │   └── ai-hiring/
    │       ├── index.astro          # 「AI 招聘与求职」专栏页（/ai-hiring/）
    │       └── [slug].astro         # 报告详情页（/ai-hiring/<slug>/）
    └── styles/
        └── global.css               # Editorial 设计系统与响应式样式
```

## 本地开发与构建

```bash
# 安装依赖
npm ci

# 启动本地开发服务器
npm run dev

# 类型检查
npm run check

# 生产构建（输出至 dist/）
npm run build

# 重新生成 OG 图（由 public/og-default.svg 渲染 1200×630 的 public/og.png）
npm run og

# 本地预览生产构建产物
npm run preview -- --port 4321
```

## Cloudflare Pages 部署参数

本项目为纯静态站点，无需 SSR 运行时或环境变量，直接在 Cloudflare Pages 关联仓库即可部署：

| 配置项 | 推荐值 |
| :--- | :--- |
| **Framework preset** | `Astro` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/`（仓库根目录） |
| **Node.js version** | `20`（可通过环境变量 `NODE_VERSION=20` 指定） |
| **Custom domain** | `asanshi.cn` |

`public/_headers` 会由 Cloudflare Pages 自动识别并应用安全头与 `/_astro/*` 长期缓存策略。

## 内容更新指引

### 1. 新增一篇研究报告

1. 在 `src/content/reports/` 下新增语义化命名的 Markdown 文件（例如 `2027-ai-infra-hiring.md`）。
2. 按 `src/content.config.ts` 的 schema 填写 frontmatter（`title`、`subtitle`、`description`、`section`、`sectionName`、`date`、`author`、`targets`、`methodologySummary`、`tags`、`readingMinutes`、`wordCount`、`copyright`、`metrics`）。
3. 正文支持标准 Markdown、GFM 表格（构建时自动包裹横向滚动容器）与 LaTeX 数学公式（`$...$`）。
4. 运行 `npm run build` 验证无报错后提交推送即可。

### 2. 新增一个研究专栏

1. 在 `src/data/sections.ts` 的 `SECTIONS` 数组中新增一条专栏元数据（`slug`、`name`、`kicker`、`tagline`、`description`、`featured`）。
2. 在 `src/pages/<new-section>/` 下仿照 `src/pages/ai-hiring/` 创建 `index.astro` 与 `[slug].astro`。
3. 在 `src/layouts/BaseLayout.astro` 的 `navItems` 中添加导航入口（按需）。
4. 首页会自动读取 `SECTIONS` 与 `reports` 集合并渲染对应专栏卡片。
