---
publishDate: 2026-12-20T10:00:00+08:00
author: Jammy
title: 这本博客怎么写文章、发相册、改履历
excerpt: 一篇写给自己的说明书：文章、相册、履历分别放在哪里，怎么新增内容，怎么本地预览和部署。
image: '~/assets/images/covers/writing.jpg'
imageAlt: 木桌上的一杯拿铁和几张旧报纸
category: 指南
tags:
  - Astro
  - Markdown
  - 教程
---

这个站点没有后台，所有内容都是仓库里的文件。改完文件、重新构建，页面就更新了。下面按内容类型分别说明。

## 写一篇文章

在 `src/data/post/` 目录下新建一个 `.md` 文件，文件名就是文章的网址。例如新建 `my-first-trip.md`，文章地址就是 `/blog/my-first-trip`。

文件开头需要一段 frontmatter：

```yaml
---
publishDate: 2026-12-26T09:00:00+08:00
title: 文章标题
excerpt: 一两句话的摘要，会显示在列表卡片和搜索结果里。
image: '~/assets/images/covers/hello.jpg'
imageAlt: 封面图的描述
category: 随笔
tags:
  - 旅行
  - 生活
author: Jammy
---
```

正文直接用 Markdown 写，支持标题、列表、引用、表格和代码块。封面图放在 `src/assets/images/covers/` 下；想先存草稿，就加上 `draft: true`，文章就不会出现在列表里。

## 新建一本相册

相册在 `src/data/album/` 目录下，每本相册是一个 Markdown 文件，照片放在 `src/assets/images/gallery/` 里。文件名同样决定网址，例如 `city-walks.md` 对应 `/gallery/city-walks`。

```yaml
---
title: 相册名称
description: 相册简介
date: 2026-11-22
location: 城市街头
cover: '~/assets/images/gallery/city/01-skyline.jpg'
coverAlt: 封面图的描述
tags:
  - 城市
  - 日常
photos:
  - src: '~/assets/images/gallery/city/01-skyline.jpg'
    alt: 图片描述
    caption: 显示在照片下方的说明文字
---
```

相册详情页会自动生成瀑布流照片墙，点击照片弹出灯箱，支持方向键切换、手机左右滑动和 Esc 关闭。首页与相册页的统计数字也是自动计算的。

照片带 GPS 信息时（图片自带 GPS EXIF，或在 `photos` 里手动填 `gps: { lat, lng }`），还会生成足迹地图：相册页右上角可切换到足迹地图视图（全部相册的足迹总览与时间线），相册详情页默认只展示照片，点「足迹路线」按钮可展开按拍摄顺序串联的路线地图，照片的地点标签可以在地图上定位。

## 更新履历和个人信息

- **履历内容**：编辑 `src/data/resume.ts`，里面分为简介、工作经历、项目经历、教育背景、技能、证书和语言几块，按格式替换成自己的经历即可。
- **个人信息**：编辑 `src/data/site.ts`，包括名字、身份、简介、邮箱、GitHub 和社交链接。首页、导航栏和页脚都会读取这里。
- **站点名称与域名**：编辑 `src/config.yaml`，记得把 `site.site` 改成你部署后的真实域名。
- **配色与字体**：编辑 `src/components/CustomStyles.astro`，浅色和深色主题的变量都在里面。
- **导航菜单**：编辑 `src/navigation.ts`。

## 本地预览与发布

常用命令只有三个：

```bash
npm run dev      # 本地预览，默认 http://localhost:4321
npm run build    # 构建静态站点到 dist/
npm run check    # 检查类型、代码规范和格式
```

构建完成后，把 `dist/` 目录部署到任意静态托管平台即可，例如 Vercel、Netlify、Cloudflare Pages 或自己的服务器。本站点还附带了 GitHub Pages 的工作流，推送到 GitHub 后稍作配置就能自动发布。

> 小提示：文章里的图片尽量用 `~/assets/images/...` 引用本地图片，Astro 会在构建时自动压缩并生成多种尺寸，页面加载会快很多。
