---
layout: page
sidebar: false
title: NIGHT SIGNAL 夜航电台
pageDetail:
  tags:
  - 电台广播
  - 深夜文化
  - 编辑排版
  - 大字衬线
  - 节目表
  rating: 9.0
  iframeSrc: /pages/night-signal-fm/index.html
  openUrl: /pages/night-signal-fm/index.html
  tips:
  - title: 布局结构
    content: 深夜独立电台官网（FM 88.3），编辑式单页叙事：吸顶页眉（衬线字标 + FM徽标 + mono 导航 + ON AIR 脉冲徽标）→ 微标签坐标行 + 巨型衬线 Hero（"Radio for the hours between."）+ NOW PLAYING 直播卡（均衡器 + 进度条）+ 频率刻度尺装饰 → NOW BROADCASTING 跑马灯 → 7 天 Tab × 29 档节目的周节目表 → 4 张 DJ 主持人卡 → 深夜蓝反转存档区（EP 编号 + 播放三角）→ count-up 数据带 → 收听频率表 + snap-underline 订阅表单 → 发射站遥测信息巨型字标页脚
  - title: 配色方案
    content: 暖米白 #F4F0E9 打底，墨黑 #16130F 正文，信号橙红 #E2482F 强调（ON AIR、频率指针、CTA、hover 反色），深夜蓝 #101C2E 反转区（存档 + 跑马灯），灰褐 #8A8378 次要文字。超大衬线 display（Source Serif 4）+ JetBrains Mono 微标签（全大写 0.2em 字距）+ Inter 正文三级字体体系。
  - title: 亮点技巧
    content: '• 频率刻度尺纯 CSS：repeating-linear-gradient 刻度线 + 88.3 红色指针旗标 + mono 数字标注

      • NOW PLAYING 均衡器：7 根不同高度/延迟的条形动画（keyframes scaleY），播放中视觉锚点

      • 跑马灯双组 marquee（hover 暂停），周节目表 Tab 纯 JS 切换 + hover 整行反色 + 橙色左边框

      • DJ 卡用 CSS 字母组合 monogram 头像（径向渐变 + 衬线首字母），hover 卡片橙红泛色

      • 深夜蓝存档区叠 scanline 微纹理（repeating-linear-gradient 透明条纹）

      • count-up 数字滚动（requestAnimationFrame 缓动），prefers-reduced-motion 直出终值

      • 入场动画严格 html.js 守卫（html.js .reveal:not(.in)），无 IntersectionObserver 全量加 .in 兜底

      • snap-underline 表单：仅底部细线，focus 动画加粗变色'
  - title: 适用场景
    content: 电台/播客/音频媒体官网、音乐厂牌与演出排期、深夜文化品牌、需要节目表/时间表网格的编辑型站点、跑马灯+直播卡组合的媒体首屏
  prev:
    text: Ironside FC 足球俱乐部
    link: /pages/ironside-fc.html
  next:
    text: Blackwood & Finch 律师事务所
    link: /pages/blackwood-finch.html
---

<PageDetail />
