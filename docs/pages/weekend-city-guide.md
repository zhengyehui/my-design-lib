---
layout: page
sidebar: false
title: THIS WEEKEND 本周末 城市文化周末指南
pageDetail:
  tags:
  - 城市指南
  - 活动日程
  - 报纸排版
  - 票根卡片
  - 高亮笔
  rating: 9.4
  iframeSrc: /pages/weekend-city-guide/index.html
  openUrl: /pages/weekend-city-guide/index.html
  tips:
  - title: 布局结构
    content: '新闻纸周报版式，10 个区块：mono 顶部信息条（期号/日期/天气 SVG）→ 双语巨型报头 Hero（SVG 票根/唱片/咖啡杯拼贴散布）→ 三日 Tab 切换日程（周五/周六/周日，12 张票根活动卡）→ 编辑精选大卡（评分 + 现场手记引言）→ count-up 数据带（横条图 + 环形图）→ CSS Grid 抽象街区地图（8 个 clip-path 不规则街区）→ 吃喝三卡 → 编辑部私藏编号行 → 深色订阅带 → 期号徽章页脚。01-06 区块编号 + 多栏发丝线排版。'
  - title: 配色方案
    content: '新闻纸米白 #F4F1E8 纸底（含网点纹理）+ 墨蓝黑 #1B2430 文字 + 荧光黄 #F2C53D 高亮笔标记（linear-gradient 60% 高度模拟真实荧光笔）+ 番茄红 #D8452F 点缀 + 纸灰 #DCD6C8。字体：Playfair Display 900 报头衬线 + Archivo 正文 grotesque + Space Mono 票据标签。'
  - title: 亮点技巧
    content: '• 荧光黄高亮笔效果：mark 标签用 linear-gradient 透明到荧光黄 60% 高度，模拟真实划线

      • 票根卡片：两侧 radial-gradient 打孔伪元素 + 虚线撕边 + 旋转印章徽章，hover 上浮微旋 + 切换时 stagger pop

      • 三日 Tab 用原生 JS + aria-selected 无障碍语义，12 场活动分日归档

      • 抽象街区地图：CSS Grid + clip-path 不规则色块 + 定位针，hover 浮出街区推荐

      • count-up + 横条填充 + 环形 stroke-dashoffset 三重兜底 1.5s 强制落值

      • 深色订阅带表单防提交 + 即时校验反馈，页脚旋转期号徽章'
  - title: 适用场景
    content: '城市文化活动指南 / 演出日程聚合、Newsletter 周报落地页、活动清单型内容页、票务/市集/展览导览，以及报纸排版 + 票根拟物 + 荧光笔高亮的编辑设计语言参考。'
  prev:
    text: YUZHEN 余真 时装设计师作品集
    link: /pages/yuzhen-atelier.html
  next:
    text: LULL 睡眠追踪应用
    link: /pages/lull-sleep.html
---

<PageDetail />
