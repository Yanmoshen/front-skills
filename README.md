# Front Skills

Front Skills 是一个前端设计模板 Skills 展示站点。它把公开网页中的设计语言提炼成可复用的 Skill：保留布局节奏、组件结构、视觉方向、动效类型和响应式规则，同时避免复制原站的 logo、商标、专有图片、源码、字体文件和完整营销文案。

站点地址：[front-skills.ballbox.org](https://front-skills.ballbox.org/)

## 这个仓库包含什么

- `src/`：静态站点源码。
- `src/skills/`：公开发布的 Skill 文件夹和对应压缩包。
- `src/previews/`：模板预览图。
- `scripts/generate-skills-data.mjs`：从 Skill 目录生成站点数据。
- `tests/`：站点内容、搜索、主题切换、模板详情页和安装命令测试。

## 本地运行

```bash
npm install
npm run generate
npm test
npx http-server src
```

打开本地服务输出的地址即可预览站点。

## 安装 Skill

每个模板详情页都会提供 Windows、Linux、macOS 的全局安装命令。安装目标是：

```text
~/.agents/skills/<skill-name>/
```

示例：

```bash
mkdir -p "$HOME/.agents/skills/front-athens-26" && curl -fsSL "https://front-skills.ballbox.org/skills/front-athens-26.tgz" | tar -xzf - -C "$HOME/.agents/skills/front-athens-26"
```

安装后，只要对应的 Agent 配置了读取 `~/.agents/skills`，就可以在提示词里使用对应 Skill，例如：

```text
使用 $front-athens-26 为这个活动页面生成前端样式。
```

## 新增一个前端模板

1. 使用 `web-style-skill-maker` 或 `web-style-skill-maker-zh` 分析目标网站。
2. 输出一个完整的 `front-<site-name>/` Skill 文件夹，而不是单个 Markdown 文件。
3. Skill 文件夹至少包含 `SKILL.md`、`references/`、`subagents/`、`demo/`、`qa/`、`scripts/`。
4. Demo 必须是原创实现，用来表达风格系统，不要复制原站页面。
5. 通过独立评分流程检查相似度、动效、交互、响应式、可访问性、性能、版权安全和可维护性。
6. 把通过检查的 Skill 放入 `src/skills/`，添加预览图到 `src/previews/`。
7. 执行：

```bash
npm run generate
npm test
```

## 版权边界

这个项目的目标是提炼设计方法，而不是复制网站。公开模板必须遵守这些规则：

- 可以提炼颜色方向、字体层级、间距节奏、布局模式、组件类型、动效类别和交互行为。
- 不要复制 logo、商标、品牌识别图形、专有插画、原站截图、完整文案、客户名单、源代码、SVG 路径、字体文件或未授权素材。
- 不要让 Demo 看起来像原站镜像，也不要造成品牌归属混淆。
- 证据截图、源码审计结果和本地测试材料只用于分析与验证；公开发布前必须清理私有路径、凭据和不该公开的素材。

## 发布方式

当前站点是纯静态站点。发布时只需要把 `src/` 目录同步到静态服务器根目录，并确保 `src/skills/*.tgz` 可以被公开下载。
