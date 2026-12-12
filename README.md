# 韩明宇的个人主页

网站源文件现在直接放在“个人主页”目录下，基于多语言 al-folio 定制。未来的发布地址为 **https://hanmingyu2008.github.io**，目前尚未发布。

## 从这里开始

在当前目录打开终端：

```powershell
npm run preview
```

第一次在其他电脑使用时，先运行 `npm install`。预览地址为 `http://127.0.0.1:4173`，按 `Ctrl+C` 关闭。

## 平时主要修改这些文件

| 想做什么 | 修改哪里 |
| --- | --- |
| 写中文简介、经历、研究、课程、译作、兴趣 | `_pages/zh-cn/` |
| 修改英文框架与目录介绍 | `_pages/en-us/` |
| 改导航文字和首页引言 | `_data/personal.json` |
| 放 PDF、图片 | `assets/pdf/`、`assets/img/` |
| 调整颜色、字体、排版 | `assets/css/personal.css` |
| 调整页面整体结构 | `_layouts/personal.liquid` |
| 改站点标题、网址与默认语言 | `_config.yml` |

添加普通链接、PDF 链接和更多段落只需编辑 Markdown。现在提供中文及英文框架页；译作、面元法笔记等详情只维护中文正文，英文目录标明 “In Chinese” 并链接中文原文。建页命令默认只创建一份中文详情页。

## 其余目录的用途

| 目录 | 用途 |
| --- | --- |
| `_layouts/`、`_includes/`、`_sass/` | 模板布局、组件和主题样式 |
| `_plugins/`、`_scripts/`、`_bibliography/` | 模板扩展、脚本和论文数据 |
| `tools/` | 本地预览工具 |
| `.github/workflows/` | GitHub Pages 自动部署 |
| `docs/upstream/` | 上游说明、演示和维护配置，归档保留，不发布到网站 |
| `node_modules/` | 自动安装的预览依赖，不用手工修改或上传 |
| `.cache/preview/` | 自动生成的本地预览，不用修改或上传 |

`Gemfile`、`package.json`、Docker 配置等放在根目录是构建工具的常见约定。带下划线的目录是 Jekyll 结构的一部分，通常不需要改名。空的可选栏目目录已经收起；需要写文章或项目时可再创建 `_posts/`、`_projects/` 等目录。

完整操作方法见 [使用说明](使用说明.md)。上游模板原始介绍见 [归档 README](docs/upstream/README.md)。

改文字、数学公式、论文链接、独立课程页和新建页面的方法，见 [编辑与扩展指南](docs/编辑与扩展指南.md)。语言与翻译现已归到兴趣下，首页保留译作入口。可运行 `npm run page:new -- --help` 查看建页命令。

当前的 Node.js 预览会检查页面与内部链接，但不能代替正式 Jekyll 构建或浏览器视觉检查。完整 Jekyll 构建仍需 Ruby / Docker 或 GitHub Actions 环境验证。
