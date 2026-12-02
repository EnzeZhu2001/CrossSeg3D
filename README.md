# CrossSeg3D project page

本目录是完整的静态网站。解压后可直接打开 `index.html` 预览。

## 发布到 GitHub Pages

将解压后的文件放到 `EnzeZhu2001/CrossSeg3D` 仓库的发布分支根目录。保留 `assets/` 目录结构。在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**、相应分支及 **/ (root)**。若使用上述仓库名，默认项目地址为 `https://enzezhu2001.github.io/CrossSeg3D/`。

## 补充链接和署名

在 `project.js` 中填写 `arxiv` 和 `code` 的完整 HTTPS 地址。每个字段对应一个按钮，填写后按钮自动启用，留空时保持灰色。

作者名单和链接位于 `index.html` 的 `authors` 区域。Enze Zhu 的署名指向 Google Scholar。Yongkang Zou 暂保留纯文字署名。

## 内容和图片

`benchmarks.js` 包含定稿表 1 与表 2 的逐场景训练与统一训练结果。首页的原始场景和实例输出取自论文定性比较图。方法图、消融图、机制分析图和定性比较图都保存在 `assets/` 中。页面字体随包提供，使用时无需联网获取页面资源。
