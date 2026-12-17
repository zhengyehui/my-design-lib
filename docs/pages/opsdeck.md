---
layout: page
sidebar: false
title: OPSDECK 智能仓储与库存运营中枢
pageDetail:
  tags:
  - 仓储管理
  - 暗色仪表盘
  - 数据可视化
  - 热力图
  - 工业 UI
  rating: 9.2
  iframeSrc: /pages/opsdeck/index.html
  openUrl: /pages/opsdeck/index.html
  tips:
  - title: 布局结构
    content: 暗色仓储运营仪表盘（WMS 系统实况界面）：系统顶栏（OPSDECK 字标 + 模块导航 + 告警徽标 + 主节点状态 + 时钟 + 用户卡）→ 面包屑页头「/ 智能仓储与库存运营中枢」+ 双 CTA（导出报表/扫码入库）→ KPI 四格统计行（库存总量/今日出库/周转率/缺货 SKU）→ 双栏网格：02 仓库区位热力图（A-D×1-8 库位占用矩阵）+ 04 低库存告警流 → 03 库存明细全宽 SKU 表格面板 → 双栏：05 近 7 日出入库统计柱状图 + 06 今日待收货 → 页脚
  - title: 配色方案
    content: GitHub Dark 系工业配色：画布 #0D1117，面板三级灰阶 #161B22 / #1B222C / #212834，发丝线 rgba(255,255,255,.08)。四色语义系统：琥珀 #F5A623（主强调/KPI/CTA）、绿 #3DDC84（正常/入库）、红 #FF5C5C（缺货/告警）、蓝 #58A6FF（在途/链接），均配 12% 透明度 soft 变体做徽标底色。文字 #E6EDF3 / #9BA7B4 两级。
  - title: 亮点技巧
    content: '• 仓库区位热力图纯 CSS 矩阵：A-D×1-8 库位格按占用率填不同透明度琥珀色，hover 显示库位号，右下角 0%→100% 渐变图例

      • KPI 数字 count-up 滚动 + ▲/▼ 涨跌语义色 + 「较上周 / 达成日目标」微注释

      • 低库存告警流：SKU 卡按时间倒序，红点脉冲 + 在库/安全线对比 + 状态徽章（紧急补货/采购待审批）

      • 库存明细表：mono SKU 编码 + 库位徽章 + 状态 pill（缺货红/预警琥珀）+ hover 整行高亮

      • 近 7 日出入库统计：CSS 柱状图（出入库双色柱 + keyframes 生长动画）+ 网格基线

      • 全站 mono 微标签（[ STOCK-TOTAL ] / [ ZONE A-D / BAY 1-8 ]）+ 编号面板标题 01–06 构成工业档案感

      • 侧边系统状态：ONLINE 呼吸点 + 延迟毫秒数 + BUILD 版本号的「系统实况」拟真细节

      • 入场动画 IntersectionObserver + 2.5s 全量兜底，尊重 prefers-reduced-motion'
  - title: 适用场景
    content: WMS/ERP/供应链等工业管理后台、数据密集型暗色仪表盘、需要热力图/表格/告警流组合的运营中枢类界面、B2B SaaS 系统实况页
  prev:
    text: HEARTWOOD 精工木作
    link: /pages/heartwood-joinery.html
  next:
    text: MARGINALIA PRESS 独立出版社
    link: /pages/marginalia-press.html
---

<PageDetail />
