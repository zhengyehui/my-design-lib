---
layout: page
sidebar: false
title: Elmsworth 城市图书馆
pageDetail:
  tags:
  - 图书馆
  - 文化机构
  - 编辑排版
  - 复古档案
  - 暖色纸质
  rating: 9.3
  iframeSrc: /pages/elmsworth-library/index.html
  openUrl: /pages/elmsworth-library/index.html
  tips:
  - title: 布局结构
    content: 128 年历史公共图书馆官网，杂志式单页叙事：吸顶页眉（衬线字标 + EST.1898 微标签 + 借书证 CTA）→ 'NOW SHELVING' 跑马灯 → 左文右书脊插画的编辑式 Hero → 新编目卡片墙（5 张图书馆目录卡）→ 服务编号行 01–04 → 冬季活动时间线 → 三栏拱窗空间展示 → 深墨绿数据统计条 → 实体借书证特写 → 勃艮第红捐赠/订阅条 → 巨型字标页脚（地址/开放时间表/联系方式/社交）
  - title: 配色方案
    content: 纸质奶油 #F6F1E7 打底模拟书刊纸张，深墨绿 #22372E 作正文与页眉（油墨感），勃艮第红 #8C2F39 强调（印章、斜体重点词、CTA），黄铜 #B08D57 次强调（编号、Dewey 标签），浅鼠尾草 #E4E9DE 交替分区。全部色值封装为 CSS 自定义属性，统计条用墨绿底反白形成节奏对比。
  - title: 亮点技巧
    content: '• 书脊插画纯 CSS 实现：writing-mode: vertical-rl 竖排书名 + 9 根不同高度/宽度/颜色的书脊 + 投影书架板

      • 目录卡打孔圆点用 radial-gradient + 内阴影模拟纸张冲孔

      • DATE DUE 印章：双层描边（outline + offset）+ transform: rotate(-6deg)，hover 时状态章变勃艮第红

      • 借书证条形码用 repeating-linear-gradient 多段条纹生成

      • 入场动画严格用 html.js 守卫（html.js .reveal:not(.in)），无 IntersectionObserver 时全量加 .in 兜底，尊重 prefers-reduced-motion

      • 数字滚动 count-up 动画（requestAnimationFrame 缓动），reduced-motion 直出终值

      • 无边框 snap-underline 输入框（仅底部细线 + focus 加粗）

      • 全站 hairline 分隔线 + 等宽字体 Dewey 编号 + 微标签字距 0.18em 的档案编号系统'
  - title: 适用场景
    content: 公共图书馆/档案馆/博物馆等文化机构官网、独立书店、阅读社区、编辑型内容站、需要书卷气与纸质感的品牌页面
  prev:
    text: Blackwood & Finch 律师事务所
    link: /pages/blackwood-finch.html
  next:
    text: HEARTWOOD 精工木作
    link: /pages/heartwood-joinery.html
---

<PageDetail />
