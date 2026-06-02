---
title: "LLM 面试整理：从 Token 到 Attention"
date: 2026-06-02T21:20:00+08:00
draft: false
tags: ["LLM", "Transformer", "Interview"]
categories: ["interview"]
summary: "用面试复述的方式串起 tokenizer、embedding、attention 和训练目标。"
---

这篇是一个起点，用来整理大模型基础问题的回答路径。

## Tokenizer

Tokenizer 把文本切分成 token，并映射成整数 ID。常见问题包括词表大小、未知词处理、多语言文本和压缩率。

## Embedding

Embedding 把离散 token ID 映射到连续向量空间。模型后续处理的是向量，而不是原始字符。

## Attention

Self-attention 的核心是让当前位置根据上下文中其他位置的信息更新表示：

{{< rawhtml >}}
$$
\mathrm{Attention}(Q,K,V)=\mathrm{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V
$$
{{< /rawhtml >}}

## 训练目标

自回归语言模型通常学习预测下一个 token。面试时可以把它解释成：模型在大量文本上学习“给定上下文后，下一个合理符号的概率分布”。
