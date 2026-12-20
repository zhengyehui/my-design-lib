---
layout: page
sidebar: false
title: SKYTRACE 实时航班雷达监控台
pageDetail:
  tags:
  - 航班雷达
  - 暗色控制台
  - 数据可视化
  - 荧光薄荷
  - 实时追踪
  rating: 9.2
  iframeSrc: /pages/skytrace-radar/index.html
  openUrl: /pages/skytrace-radar/index.html
  tips:
  - title: 布局结构
    content: 航空数据控制台式单页，灵感来自 Ethiack（Awwwards SOTD）的暗色作战美学与 Podium（recent.design）的编辑式元数据列表：吸顶毛玻璃导航（呼吸点字标 + mono 导航 + UTC 实时时钟 + LIVE 胶囊）→ 巨字 Hero（描边/实心/荧光绿三态混排 + 右侧三格实时数据卡）→ 全站核心「雷达控制台」（终端顶栏三灯 + 左侧 8 航班实时列表 + 中央点阵世界地图 + 右侧航迹详情面板 + 局部雷达扫描仪）→ 遥测跑马灯 → 四格 count-up 数据带 → 三层数据链路技术卡 → 空域负载横条图 + 准点率环形图 → 深绿渐变 CTA → 元数据列表页脚 + 巨型描边字标
  - title: 配色方案
    content: 深海军蓝黑 #070D18 底 + 磷光薄荷绿 #35E6B0 单强调色 + 天蓝 #6EA8FF 航路点辅助色 + 琥珀 #FFB454 告警色 + 冷蓝灰文字 #EAF1FF/#8CA0BF。面板 #0C1526 玻璃质感描边卡，雷达扫描 conic-gradient 荧光渐变，深夜塔台控制室的克制荧光美学。
  - title: 亮点技巧
    content: '• 点阵世界地图：PIL 预渲染 112×52 陆地掩膜注入 SVG，JS 逐点绘制荧光圆点大陆，叠加经纬网格 + 12 个城市航路点辉光 + 6 条大圆航线（渐变描边 + 虚线流动）+ SMIL animateMotion 飞机沿航路自动巡航

      • 雷达控制台三栏联动：航班列表 aria 按钮点击 → 右侧详情面板（呼号/航司/进度条/高度速度航向三仪表/垂直剖面图/元数据行）全量刷新，选中态荧光绿左边框

      • 局部雷达扫描仪：conic-gradient 4.5s 无限旋转扫描线 + SVG 距离环 + 目标点闪烁，纯 CSS 实现雷达质感

      • Ethiack 式遥测跑马灯：内容翻倍 + translateX(-50%) 无缝循环，告警事件琥珀色高亮，mono 字距 .12em

      • count-up 数据带（easeOutCubic 1.5s）+ 空域负载横条 IntersectionObserver 填充 + 准点率环形图 stroke-dasharray 动画

      • 全站 mono 微标签体系（letter-spacing .2em+ uppercase）+ UTC 实时时钟 + T+ 刷新延迟跳秒 + 在空架数随机波动模拟实时感

      • 入口动画 html.js 守卫 + IntersectionObserver + 2.6s 全量兜底（含 countup/横条/环形图），尊重 prefers-reduced-motion'
  - title: 适用场景
    content: 航空/物流/车联网类实时监控台、暗色数据仪表盘与控制室界面、数据可视化展示页、开发者 API 产品官网、遥测/运维类产品落地页
  prev:
    text: CINEFIELD 电影星图选片器
    link: /pages/cinefield.html
  next:
    text: FLEURAGE 周花订阅
    link: /pages/fleurage-flowers.html
---

<PageDetail />
