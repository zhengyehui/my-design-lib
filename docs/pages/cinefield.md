---
layout: page
sidebar: false
title: CINEFIELD 电影星图选片器
pageDetail:
  tags:
  - 互动选片
  - Canvas 星图
  - 暗色数据艺术
  - 酸性绿
  - 交互工具
  rating: 9.3
  iframeSrc: /pages/cinefield/index.html
  openUrl: /pages/cinefield/index.html
  tips:
  - title: 布局结构
    content: 电影数据天文台式单页，灵感来自 recent.design（Godly）精选的 "There's Nothing to Watch"：吸顶毛玻璃导航（呼吸点字标 + mono 导航 + 胶囊 CTA）→ 波纹暗绿预告卡（SVG 波浪线）+ 引号巨字 Hero「今晚，看什么？」（描边/实心/酸绿三态混排）→ 元数据边栏 + 四格 count-up 数据带 → 关键词跑马灯 → 选片台控制台（终端顶栏 + 三行预设卡：氛围 5 选 / 时长 3 选 / 年代 5 选 + 白色全宽生成按钮）→ 动态片单三卡（渐变海报 + 轨道装饰 + SVG 匹配环 + 换一批）→ 全幅 Canvas 星图（HUD 四角标注 + 图例 + 悬停 tooltip）→ 影史地层柱状图 + 流派分布条 → 三步方法描边大编号 → 波纹暗绿 CTA → 巨型描边字标页脚
  - title: 配色方案
    content: 近黑深空底 #070B08（带绿灰调）+ 酸性柠檬绿 #C8F542 单强调色 + 暗苔绿卡片 #0E2417/#123020 + 纸白 #F6F8F2 + 灰绿辅助 #7C8A78。海报与图表用同一酸绿渐变家族（绿/蓝/粉/橙/紫五色星域图例），深夜数据天文台的克制荧光美学。
  - title: 亮点技巧
    content: '• 引号巨字 Hero：「」引号以酸绿细字重垂直对齐，实心/描边（-webkit-text-stroke）/酸绿三段字形节奏

      • 预设单选卡状态机：aria-pressed + 对勾圆点弹性缩放（cubic-bezier(.34,1.56,.64,1)），白色描边表示选中，复刻源站 Continue 面板交互

      • Canvas 星图：560 颗星星按深度分层视差（鼠标跟踪缓动），正弦闪烁、近邻大星连线成星座、随机流星拖尾渐变、命名星悬停 tooltip

      • 片单生成引擎：30 部真实电影数据（氛围/时长/年代三维标签），筛选 + Fisher-Yates 洗牌 + 匹配度 SVG 环形进度，无结果时自动放宽轨道

      • SVG 波浪线暗绿卡（预告卡/CTA 双用）+ 全站 mono 微标签（letter-spacing .22em）+ 胶片颗粒 radial-gradient 纹理

      • count-up 数据带（easeOutCubic）+ 流派分布条 IntersectionObserver 填充 + 跑马灯无缝循环（内容翻倍 + translateX -50%）

      • 入场动画 html.js 守卫 + IntersectionObserver + 2.6s 全量兜底，尊重 prefers-reduced-motion'
  - title: 适用场景
    content: 电影/流媒体相关互动体验、数据艺术与可视化实验页、"今晚看什么"类决策工具、暗色荧光系品牌活动页、Canvas 交互展示的教学范例
  prev:
    text: MARGINALIA PRESS 独立出版社
    link: /pages/marginalia-press.html
  next:
    text: SKYTRACE 实时航班雷达监控台
    link: /pages/skytrace-radar.html
---

<PageDetail />
