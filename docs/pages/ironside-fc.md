---
layout: page
sidebar: false
title: IRONSIDE FC — 工业遗产足球俱乐部官网 · Forge Night 比赛日
pageDetail:
  tags:
  - 俱乐部官网
  - 比赛日视觉
  - 工业复古
  - 体育编辑
  - 品牌识别
  rating: 9.2
  iframeSrc: /pages/ironside-fc/index.html
  openUrl: /pages/ironside-fc/index.html
  tips:
  - title: 布局结构
    content: 比赛日节目单 × 瑞士体育编辑的十段式结构——粘性墨黑导航（盾徽 + IRONSIDE FC 字标 + 胶囊 CTA）→ 全出血比赛日 Hero（危险条纹底纹 + 巨型压缩标题 MATCHDAY 14 + 实时倒计时数字盒 + 双 CTA + 大盾徽）→ 橙色比分跑马灯 → 赛程/战绩表（8 行，日期/赛事/对阵/球场/票务五列）→ 8 张球衣号码球员卡 → 01/02/03 编号社论章节（The Forge / The Terraces / The Future）→ 深色荣誉数据带（数字滚动）→ 橙色季票带（三档价格排版块）→ 三件纯 CSS 商品块 → 巨型字标页脚（赞助商文字 logo 行 + 联系方式 + TW/IG/YT 社交缩写）
  - title: 配色方案
    content: 锻造夜色——锻造橙 #E8552F（跑马灯底、表行反色、数字强调、危险条纹），墨黑 #14110F（导航/Hero/荣誉带/页脚基底），暖米白 #F2EBE0（正文版面与球员卡），钢灰 #8A8378（次级文字与标签），深牛血红 #5C1F16（复古球衣与细节层次）。全部走 CSS 自定义属性，双色反差强烈、像油墨印刷的赛刊。
  - title: 亮点技巧
    content: '• 危险条纹 = repeating-linear-gradient(-45deg) 低透明度铺底 + 页脚/导航处高对比 45° 条纹压边，工业质感全靠渐变无图片

      • 比分跑马灯：CSS keyframes translateX(-50%) + 内容复制两遍无缝循环，hover 暂停、prefers-reduced-motion 自动降级为静态换行

      • 赛程表 hover 整行反色（橙底米白字、比分数字换色），倒计时与比分/日期全部 font-variant-numeric: tabular-nums 对齐

      • 盾徽为纯 inline SVG symbol + use 复用，交叉锻锤 / IRONSIDE 橙带 / 1897 铆钉，导航、Hero、页脚三处以 CSS 变量换色

      • 入场动画严格 html.js 守卫（html.js .reveal:not(.in){opacity:0}），无 IntersectionObserver 或减少动效偏好时全量加 .in 兜底

      • 球衣、围巾商品图全 CSS 实现：clip-path 衣型轮廓 + repeating-linear-gradient 条纹/横杠 + 文字围巾标，hover 带 -2deg 倾斜上浮'
  - title: 适用场景
    content: 足球俱乐部/运动队官方网站、比赛日专题与赛刊数字化、体育品牌识别提案、票务与会员转化落地页、工业复古风编辑型站点
  next:
    text: NIGHT SIGNAL 夜航电台
    link: /pages/night-signal-fm.html
---

<PageDetail />
