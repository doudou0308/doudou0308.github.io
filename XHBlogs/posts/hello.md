---
title: "在 OPPO R9s 上跑服务器"
date: "2026-11-28"
description: "在 Termux 里用旧手机跑 Minecraft、SSH 和个人博客的实践。"
tags: [Termux, 手机服务器]
---

这台 2016 年的手机现在同时跑着：

- Minecraft Java 26.3 服务端
- SSH 远程管理
- 内网穿透隧道
- 你现在看到的这个博客

全部跑在 Termux 里，没有 root。

## 硬件

| 项目 | 规格 |
|---|---|
| CPU | 骁龙 625，8 核 A53 @2.0GHz |
| 内存 | 3.5 GB + 2.25 GB zram |
| 存储 | 64 GB |

## 有意思的地方

它跑得动 Java 25，能开 MC 服务器，但**加不了模组**——A53 的单核性能顶不住。
