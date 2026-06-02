---
title: "Hugo 写作工作流"
date: 2026-06-02T21:10:00+08:00
draft: false
tags: ["Hugo", "Workflow"]
categories: ["notes"]
summary: "用 Hugo 管理学习笔记时，重点是让新增文章、预览和发布都足够顺手。"
---

Hugo 的优势是快、简单、文件结构清楚。学习笔记适合用 Markdown 管理，站点只负责组织、检索和展示。

## 新增文章

安装 Hugo 后，可以这样创建新笔记：

```powershell
hugo new notes/my-topic.md
```

然后编辑 `content/notes/my-topic.md` 里的标题、标签和正文。

## 本地预览

```powershell
hugo server -D
```

`-D` 会显示草稿文章，适合写作时使用。

## 内容分类

这个站点默认有两个主分区：

- `notes`：日常学习笔记
- `interview`：面试题和知识点复盘
