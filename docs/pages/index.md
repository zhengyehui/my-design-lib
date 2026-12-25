---
layout: page
title: 页面灵感画廊
description: 260 个完整页面设计展示 — 像 Awwwards 一样浏览和获取灵感
sidebar: false
---

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'

// iframesReady 控制所有 iframe 的 src 赋值时机
// 初始 false → iframe 不加载 → 页面以最终高度完整渲染 → 刷新时浏览器不会滚到底
const iframesReady = ref(false)

onMounted(() => {
  if (typeof window === 'undefined') return

  // 禁用浏览器滚动位置恢复
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }
  window.scrollTo(0, 0)

  // 延迟加载 iframe
  nextTick(() => {
    requestAnimationFrame(() => {
      iframesReady.value = true
    })
  })

  // 滚动守卫：iframe 加载过程中的非用户滚动都拦住，1 秒后或用户主动交互后解除
  let guarding = true
  const release = () => { guarding = false }
  const guard = () => {
    if (guarding && window.scrollY > 0) window.scrollTo(0, 0)
  }
  window.addEventListener('scroll', guard, { passive: true })
  // 用户一旦主动滚动/触摸/按方向键，立刻解除守卫
  window.addEventListener('wheel', release, { passive: true, once: true })
  window.addEventListener('touchstart', release, { passive: true, once: true })
  window.addEventListener('keydown', release, { once: true })
  setTimeout(() => {
    guarding = false
    window.removeEventListener('scroll', guard)
  }, 1000)
})

const pages = [
  {
    id: 'saas-landing',
    title: 'NovaPay SaaS 落地页',
    category: 'landing',
    tags: ['SaaS', '支付', '渐变'],
    colors: ['#6366f1', '#7c3aed', '#eef2ff'],
    rating: 9.2,
    description: '现代 SaaS 产品落地页，渐变 Hero + 特性卡片 + CTA 区域',
  },
  {
    id: 'portfolio',
    title: '创意作品集',
    category: 'portfolio',
    tags: ['暗色', '作品集', '动效'],
    colors: ['#0a0a0a', '#6366f1', '#ec4899'],
    rating: 9.5,
    description: '暗色系个人作品集，渐变背景 + 作品网格 + 技能展示',
  },
  {
    id: 'dashboard-dark',
    title: 'Nexus 数据仪表盘',
    category: 'app',
    tags: ['暗色', '数据', '管理后台'],
    colors: ['#0f0f14', '#6366f1', '#1a1a24'],
    rating: 9.0,
    description: '暗色模式数据分析仪表盘，侧边栏 + 统计卡片 + 图表 + 表格',
  },
  {
    id: 'checkout',
    title: 'ShopFlow 结账页',
    category: 'ecommerce',
    tags: ['电商', '表单', '支付'],
    colors: ['#f8f9fb', '#6366f1', '#fff'],
    rating: 8.8,
    description: '电商结账流程，步骤指示器 + 表单 + 订单摘要侧栏',
  },
  {
    id: '404-creative',
    title: '太空主题 404',
    category: 'creative',
    tags: ['404', '动效', '创意'],
    colors: ['#0a0a0a', '#6366f1', '#a855f7'],
    rating: 9.3,
    description: '太空主题创意 404 页面，星空动画 + 渐变数字 + 漂浮元素',
  },
  {
    id: 'agency-portfolio',
    title: 'Studio Creative 设计机构',
    category: 'portfolio',
    tags: ['设计机构', '作品集', '品牌设计'],
    colors: ['#1a1a1a', '#f8f7f4', '#e63946'],
    rating: 9.4,
    description: '现代设计机构作品集，灵感来自 Locomotive，包含作品展示、服务介绍、客户评价',
  },
  {
    id: 'conference-landing',
    title: 'TechConf 科技大会',
    category: 'landing',
    tags: ['科技大会', '会议网站', '活动页面'],
    colors: ['#0a2540', '#635bff', '#00d4ff'],
    rating: 9.6,
    description: '专业科技大会落地页，灵感来自 Stripe Sessions，包含议程、演讲者、门票定价',
  },
  {
    id: 'ai-saas-landing',
    title: 'NexusAI 智能平台',
    category: 'landing',
    tags: ['AI', 'SaaS', '产品展示', '登录框'],
    colors: ['#fafbfc', '#6366f1', '#4f46e5'],
    rating: 9.4,
    description: 'AI SaaS 产品落地页，灵感来自 AuthKit/Amie，包含产品窗口展示、特性网格、客户评价',
  },
  {
    id: 'studio-creative',
    title: 'VOID 创意工作室',
    category: 'portfolio',
    tags: ['暗色', '设计机构', '作品集', 'Marquee'],
    colors: ['#0a0a0a', '#ff4d00', '#141414'],
    rating: 9.5,
    description: '暗色系创意工作室落地页，灵感来自 Locomotive，包含作品网格、服务介绍、无限滚动 Marquee',
  },
  {
    id: 'auth-modern',
    title: 'AuthKit 现代认证页',
    category: 'app',
    tags: ['认证', '登录', '社交登录', '明暗主题'],
    colors: ['#0f0f14', '#6366f1', '#ffffff'],
    rating: 9.4,
    description: '现代认证登录页面，灵感来自 AuthKit/WorkOS，包含登录表单、社交登录、明暗主题切换',
  },
  {
    id: 'product-minimal',
    title: 'FlowDesk 极简产品页',
    category: 'landing',
    tags: ['产品页', '极简', 'SaaS', '产品预览'],
    colors: ['#ffffff', '#0f172a', '#f8fafc'],
    rating: 9.3,
    description: '极简产品落地页，灵感来自 Tatem/Amie，包含产品预览窗口、特性网格、分栏展示',
  },
  {
    id: '3d-interactive-landing',
    title: '3D 互动落地页',
    category: 'landing',
    tags: ['3D', '互动', '沉浸式', '创意工作室'],
    colors: ['#000000', '#6366f1', '#8b5cf6'],
    rating: 9.5,
    description: '受 Lusion.co 启发的 3D 互动落地页，沉浸式数字体验，3D 动画背景 + 作品展示',
  },
  {
    id: 'tech-blog',
    title: 'DevChronicle 技术博客',
    category: 'content',
    tags: ['博客', '编辑设计', '文章列表', 'Newsletter'],
    colors: ['#ffffff', '#6366f1', '#f59e0b'],
    rating: 9.4,
    description: '现代技术博客页面，灵感来自 Stripe/Vercel 博客，包含 Featured 文章、卡片网格、侧边栏、Newsletter 订阅',
  },
  {
    id: 'analytics-dashboard',
    title: '数据分析仪表盘',
    category: 'app',
    tags: ['仪表盘', '数据分析', '暗色主题', '图表'],
    colors: ['#0f0f14', '#6366f1', '#10b981'],
    rating: 9.5,
    description: '暗色主题数据分析仪表盘，灵感来自 Mixpanel/Amplitude，包含统计卡片、SVG 图表、数据表格',
  },
  {
    id: 'product-showcase',
    title: 'Bloom 生活方式电商',
    category: 'ecommerce',
    tags: ['电商', '产品展示', '生活方式', '暖色'],
    colors: ['#2d6a4f', '#52b788', '#fefae0'],
    rating: 9.3,
    description: '现代生活方式品牌电商页，灵感来自 Happly，包含产品网格、特色产品展示、用户评价、Newsletter',
  },
  {
    id: 'coming-soon',
    title: 'Pulse 品牌上线预告',
    category: 'creative',
    tags: ['Coming Soon', '倒计时', '创意', '暗色'],
    colors: ['#0a0a0a', '#6366f1', '#ec4899'],
    rating: 9.4,
    description: '创意品牌上线预告页，动画渐变背景 + 倒计时器 + 浮动粒子 + 渐变文字效果',
  },
  {
    id: 'restaurant-ember',
    title: 'Ember Kitchen 餐厅落地页',
    category: 'landing',
    tags: ['餐厅', '暖色', '美食', '预约'],
    colors: ['#d97706', '#1a1a1a', '#faf8f5'],
    rating: 9.5,
    description: '高端餐厅落地页，灵感来自 Haven Coffee，暗色 Hero + 粒子动效 + 菜单展示 + 预约 CTA',
  },
  {
    id: 'pricing-page',
    title: 'CloudStack 定价页',
    category: 'landing',
    tags: ['定价', 'SaaS', '对比表', 'FAQ'],
    colors: ['#6366f1', '#7c3aed', '#eef2ff'],
    rating: 9.3,
    description: '现代 SaaS 定价页，灵感来自 Amie/Stripe，包含月付年付切换、三栏定价卡片、功能对比表、FAQ 手风琴',
  },
  {
    id: 'music-player',
    title: 'WaveSync 音乐播放器',
    category: 'creative',
    tags: ['音乐', '播放器', '暗色', '媒体'],
    colors: ['#0a0a0f', '#8b5cf6', '#ec4899'],
    rating: 9.5,
    description: '暗色系音乐流媒体播放器，三栏布局 + 环境光背景 + 播放队列 + 底部控制条',
  },
  {
    id: 'fitness-app',
    title: 'VitalFit 健身追踪',
    category: 'app',
    tags: ['健身', '健康', '运动', '数据'],
    colors: ['#f0f4f8', '#10b981', '#f97316'],
    rating: 9.4,
    description: '健身追踪应用仪表盘，SVG 环形图 + 运动数据统计 + 心率监测 + 打卡日历',
  },
  {
    id: 'case-study',
    title: 'Arclight 品牌重塑案例',
    category: 'portfolio',
    tags: ['案例研究', '品牌重塑', 'B2B SaaS', '暗色'],
    colors: ['#07070d', '#6366f1', '#ec4899'],
    rating: 9.6,
    description: 'B2B SaaS 品牌重塑案例研究，灵感来自 Evervault + Traffic Productions，包含项目概览、流程时间线、成果数据、作品展示',
  },
  {
    id: 'docs-portal',
    title: 'DevDocs 现代文档门户',
    category: 'content',
    tags: ['文档', '门户', '开发者体验', '代码高亮'],
    colors: ['#ffffff', '#6366f1', '#1e1e2e'],
    rating: 9.5,
    description: '现代技术文档门户，灵感来自 Stripe/Railway 文档，包含三栏布局、代码高亮、API 参数表、步骤引导、Callout 提示',
  },
  {
    id: 'job-board',
    title: 'TalentFlow 招聘平台',
    category: 'industry',
    tags: ['招聘', '求职', 'SaaS平台', '深色Hero'],
    colors: ['#0f172a', '#6366f1', '#10b981'],
    rating: 9.4,
    description: '现代招聘平台页面，灵感来自 levels.fyi/Notion Careers，包含搜索筛选、职位卡片、侧边栏热招公司、趋势排行',
  },
  {
    id: 'real-estate-luxury',
    title: 'Luxe Estates 奢华房产',
    category: 'industry',
    tags: ['房产', '奢华', '暗色主题', '大图展示'],
    colors: ['#0d0d0d', '#c9a96e', '#161616'],
    rating: 9.5,
    description: '奢华房产落地页，Playfair Display 衬线字体 + 金色强调 + 全屏 Hero + 房源网格 + 搜索筛选 + 经纪人团队',
  },
  {
    id: 'magazine-editorial',
    title: 'Mono Journal 杂志编辑',
    category: 'content',
    tags: ['杂志', '编辑设计', '报纸', '内容排版'],
    colors: ['#f8f6f1', '#c0392b', '#1a1a1a'],
    rating: 9.4,
    description: '现代杂志编辑页面，DM Serif Display 衬线字体 + 双线边框报刊风 + 特色文章网格 + 观点金句 + Newsletter 订阅',
  },
  {
    id: 'product-detail-premium',
    title: 'Lumina Pro 产品详情页',
    category: 'ecommerce',
    tags: ['产品详情', 'PDP', '暗色', '硬件'],
    colors: ['#0a0a0f', '#6366f1', '#8b5cf6'],
    rating: 9.4,
    description: '暗色系硬件产品详情页，灵感来自 Opal Camera，全屏 Hero + 特性网格 + 交替展示 + 对比表格 + 粘性购买栏',
  },
  {
    id: 'weather-dashboard',
    title: 'SkyPulse 天气仪表盘',
    category: 'app',
    tags: ['天气', '仪表盘', '暗色', '动效', '毛玻璃'],
    colors: ['#1a1a3e', '#0d1b2a', '#f59e0b'],
    rating: 9.5,
    description: '深蓝渐变天气仪表盘，毛玻璃卡片 + 动态 SVG 图标 + 浮动光球动画 + 日出日落弧线 + 空气质量指数',
  },
  {
    id: 'saas-changelog',
    title: 'FlowSync 更新日志',
    category: 'content',
    tags: ['更新日志', 'SaaS', '时间线', '标签筛选'],
    colors: ['#ffffff', '#6366f1', '#e2e8f0'],
    rating: 9.3,
    description: 'SaaS 产品更新日志，左侧时间线 + 标签筛选 + 搜索过滤 + 版本卡片展开折叠 + 彩色变更徽章',
  },
  {
    id: 'edu-platform',
    title: 'LearnHub 在线学习平台',
    category: 'industry',
    tags: ['在线教育', '课程', '学习路径', '讲师'],
    colors: ['#0d9488', '#6366f1', '#f0fdfa'],
    rating: 9.4,
    description: '现代在线学习平台，搜索栏 + 课程网格 + 学习路径 + 讲师展示 + 进度追踪',
  },
  {
    id: 'travel-booking',
    title: 'Voyager 旅行预订',
    category: 'industry',
    tags: ['旅行', '预订', '奢华', '目的地'],
    colors: ['#0c1445', '#e8614d', '#c9a96e'],
    rating: 9.5,
    description: '沉浸式旅行预订平台，星空动画 Hero + 毛玻璃搜索框 + 目的地网格 + 套餐定价',
  },
  {
    id: 'crypto-web3',
    title: 'NovaChain Web3 DeFi 落地页',
    category: 'industry',
    tags: ['Web3', 'DeFi', '暗色主题', '加密货币'],
    colors: ['#050510', '#06b6d4', '#8b5cf6'],
    rating: 9.5,
    description: 'Web3 DeFi 产品落地页，暗色太空底 + 霓虹光球动画 + Token 数据展示 + 路线图 + Marquee 合作伙伴',
  },
  {
    id: 'newsletter-landing',
    title: 'The Signal Newsletter 落地页',
    category: 'content',
    tags: ['Newsletter', '内容创作', '极简', '订阅'],
    colors: ['#fafaf9', '#6366f1', '#ec4899'],
    rating: 9.4,
    description: '现代 Newsletter 订阅落地页，渐变文字标题 + 邮箱表单 + 往期精选 + 读者评价 + 暗色 CTA',
  },
  {
    id: 'fashion-brand',
    title: 'Maison Élégance 时尚品牌',
    category: 'industry',
    tags: ['时尚', '奢侈品', '品牌', '衬线字体'],
    colors: ['#faf8f5', '#1a1a1a', '#b8956a'],
    rating: 9.4,
    description: '奢华时尚品牌官网，Playfair Display 衬线字体 + 暖色奶油底 + 产品横向滚动 + 匠心工艺分栏',
  },
  {
    id: 'podcast-show',
    title: 'SoundWave 播客频道',
    category: 'creative',
    tags: ['播客', '音频', '媒体', '暗色主题', '波形动画'],
    colors: ['#0a0a0f', '#ff6b35', '#8b5cf6'],
    rating: 9.4,
    description: '暗色系播客频道页，毛玻璃导航 + CSS 波形动画 + 集数网格 + 主持人介绍 + 听众评价 + Newsletter',
  },
  {
    id: 'fintech-app',
    title: 'NeoBank 数字银行',
    category: 'app',
    tags: ['金融科技', '银行', '数字支付', '明色主题'],
    colors: ['#ffffff', '#00c9a7', '#6366f1'],
    rating: 9.5,
    description: '现代数字银行产品页，CSS 手机模型 + 虚拟银行卡扇形展开 + 交易记录 + 安全特性 + 定价方案',
  },
  {
    id: 'health-ai',
    title: 'Lóvi Care AI 健康管理',
    category: 'industry',
    tags: ['健康', 'AI', '医疗', '护肤'],
    colors: ['#151581', '#5163FF', '#F6F6FA'],
    rating: 9.5,
    description: 'AI 皮肤管理应用落地页，灵感来自 Lóvi.care，手机模型扫描动画 + AI 对话演示 + 成分检测 + 用户评价',
  },
  {
    id: 'photography-portfolio',
    title: 'Atelier Lumière 摄影作品集',
    category: 'portfolio',
    tags: ['摄影', '作品集', '极简', '衬线字体'],
    colors: ['#faf9f7', '#1a1a1a', '#c4a35a'],
    rating: 9.4,
    description: '极简摄影作品集，Playfair Display 衬线字体 + 12 列不等宽网格 + mix-blend-mode 导航 + Marquee 滚动条',
  },
  {
    id: 'architecture-studio',
    title: 'Atelier Noir 建筑设计工作室',
    category: 'portfolio',
    tags: ['建筑设计', '暗色主题', '作品集', '奢华'],
    colors: ['#0a0a0a', '#c9a96e', '#f5f0eb'],
    rating: 9.5,
    description: '暗色系建筑设计工作室，衬线字体 + 宽字距 + 横向滚动画廊 + 交错项目展示',
  },
  {
    id: 'nonprofit-impact',
    title: 'Hope Forward 公益教育平台',
    category: 'industry',
    tags: ['公益', '非营利', '教育', '暗色Hero'],
    colors: ['#0c1d3a', '#e8614d', '#faf8f5'],
    rating: 9.4,
    description: '公益教育组织落地页，浮动粒子动画 + 影响力数据 + 项目网格 + 捐赠 CTA',
  },
  {
    id: 'game-studio',
    title: 'NexusForge 游戏工作室',
    category: 'creative',
    tags: ['游戏', '工作室', '暗色主题', '粒子动画', '招聘'],
    colors: ['#0a0a0f', '#ff4d00', '#ff8a00'],
    rating: 9.5,
    description: '暗色系游戏工作室落地页，Canvas 粒子连线 + 游戏展示网格 + 团队卡片 + 招聘列表 + Marquee 滚动',
  },
  {
    id: 'cloud-storage-app',
    title: 'NimbusDrive 云存储应用',
    category: 'app',
    tags: ['云存储', '文件管理', '协作', '明色主题'],
    colors: ['#f5f5f5', '#0077ff', '#ffffff'],
    rating: 9.3,
    description: '明色系云存储 SaaS 落地页，灵感来自 Shuttle.zip，CSS 文件管理器 UI + 协作光标 + 命令面板 + 存储提供商选择器',
  },
  {
    id: 'ai-music-studio',
    title: 'MuseFlow AI 音乐创作',
    category: 'creative',
    tags: ['AI', '音乐', '暗色主题', '创意工具'],
    colors: ['#0a0a0f', '#8b5cf6', '#ec4899'],
    rating: 9.5,
    description: '暗色极简 AI 音乐创作工具落地页，灵感来自 Haptic.app，CSS 音频波形动画 + 手机模型 + 哲学叙事 + 定价卡片',
  },
  {
    id: 'streetwear-store',
    title: 'KŌDA 运动潮牌商城',
    category: 'ecommerce',
    tags: ['电商', '潮牌', '暗色主题', '运动品牌', 'Marquee'],
    colors: ['#0a0a0a', '#ff4d00', '#00ff88'],
    rating: 9.5,
    description: '暗色系运动潮牌商城，灵感来自 Outfit/ASICS/Nike SNKRS，包含 Hero 网格背景 + Marquee 滚动 + 产品网格 + Quick Add 浮层 + 特色产品规格展示 + 品牌宣言',
  },
  {
    id: 'coffee-subscription',
    title: 'Terroir Coffee 精品咖啡电商',
    category: 'ecommerce',
    tags: ['电商', '咖啡', '订阅', '精品', '暖色'],
    colors: ['#FAF8F4', '#3C2415', '#C9A96E'],
    rating: 9.4,
    description: '精品咖啡品牌电商，灵感来自 WatchHouse，暗色 Hero + 胶片噪点 + Marquee 滚动 + 产品卡片 + 订阅方案 + 产地故事',
  },
  {
    id: 'luxury-candle',
    title: 'Maison Lumière 奢华香薰蜡烛',
    category: 'ecommerce',
    tags: ['电商', '香薰', '蜡烛', '奢华', '暗色'],
    colors: ['#08080d', '#C9A96E', '#C4722F'],
    rating: 9.5,
    description: '奢华香薰蜡烛品牌电商，暗色 Hero + 浮动光球动画 + CSS 蜡烛火焰 + 产品网格 + 品牌故事 + 用户评价',
  },
  {
    id: 'help-center',
    title: 'Pulse 帮助中心',
    category: 'content',
    tags: ['帮助中心', '知识库', 'FAQ', '搜索', '客服'],
    colors: ['#0f0f23', '#6366f1', '#f8fafc'],
    rating: 9.4,
    description: '现代 SaaS 帮助中心，暗色渐变搜索 Hero + 分类网格 + 热门文章 + 编辑推荐 + FAQ 手风琴 + 联系 CTA',
  },
  {
    id: 'wine-ecommerce',
    title: 'Cuvée Noir 葡萄酒电商',
    category: 'ecommerce',
    tags: ['电商', '葡萄酒', '奢华', '暗色主题'],
    colors: ['#08080d', '#C41E3A', '#C9A96E'],
    rating: 9.4,
    description: '暗色系奢华葡萄酒电商，灵感来自 Awwwards 精选电商，SVG 酒杯装饰 + 品鉴笔记风味轮 + 庄萄园故事 + 会员俱乐部定价',
  },
  {
    id: 'type-foundry',
    title: 'Mono Type Foundry 字体铸造厂',
    category: 'creative',
    tags: ['字体铸造厂', '排版', '暗色主题', 'Marquee'],
    colors: ['#0a0a0a', '#c9a96e', '#f5f0eb'],
    rating: 9.5,
    description: '暗色系字体铸造厂落地页，灵感来自 SILENCIO/monotype，超大排版 Hero + Marquee 滚动 + 字体展示网格 + 双向大字排版 + 服务列表',
  },
  {
    id: 'split-panel-portfolio',
    title: 'Studio Prism 创意总监作品集',
    category: 'portfolio',
    tags: ['作品集', '分屏布局', '衬线字体', '暗色主题', '创意总监'],
    colors: ['#0a0a0a', '#ffffff', '#333333'],
    rating: 9.5,
    description: '灵感来自 endless.design/andagain.uk 的分屏布局创意总监作品集，左侧固定边栏 + 右侧滚动画廊 + Playfair Display 衬线字体 + Marquee 滚动 + 数字计数器动画',
  },
  {
    id: 'knowledge-base',
    title: 'NexusBase 知识库中心',
    category: 'content',
    tags: ['知识库', 'Wiki', '技术文档', '阅读体验', '分类导航'],
    colors: ['#0f172a', '#6366f1', '#fafbfc'],
    rating: 9.4,
    description: '灵感来自 WikiWand 的现代知识库中心，深色侧边栏 + 精选文章渐变 Hero + 分类药丸筛选 + 文章卡片网格 + 热门排行 + 标签云 + 更新日志',
  },
  {
    id: 'beauty-skincare',
    title: 'AURA Beauty 美妆电商',
    category: 'ecommerce',
    tags: ['美妆', '护肤', '纯净美妆', '电商', '玫瑰金'],
    colors: ['#c9a087', '#faf8f5', '#1a1a1a'],
    rating: 9.4,
    description: '高端纯净美妆电商，Cormorant Garamond 衬线字体 + 玫瑰金配色 + 产品浮动动画 + 成分轨道旋转 + 护肤步骤流程 + Instagram 网格',
  },
  {
    id: 'canvas-generative-art',
    title: 'Canvas 创意编码工作室',
    category: 'creative',
    tags: ['生成艺术', '创意编码', '暗色主题', 'CSS动画', 'Shader'],
    colors: ['#05050a', '#00d4ff', '#6366f1'],
    rating: 9.5,
    description: '暗色系创意编码工作室落地页，CSS-only 生成艺术画廊 + 动态模糊光球背景 + 斐波那契螺旋 + 矩阵雨 + 无限滚动 Marquee',
  },
  {
    id: 'art-gallery',
    title: 'Galerie Noir 当代艺术画廊',
    category: 'portfolio',
    tags: ['艺术画廊', '极简', '衬线字体', 'Marquee', '展览'],
    colors: ['#faf9f7', '#1a1a1a', '#c9a96e'],
    rating: 9.5,
    description: '博物馆级当代艺术画廊，灵感来自 Goodman Gallery，Playfair Display 衬线字体 + 12 列不等宽作品网格 + CSS 抽象艺术装饰 + Marquee 滚动 + 展览日程',
  },
  {
    id: 'project-management',
    title: 'TaskPilot 项目管理仪表盘',
    category: 'app',
    tags: ['项目管理', '看板', '暗色主题', '仪表盘', '团队协作'],
    colors: ['#0a0a12', '#6366f1', '#10b981'],
    rating: 9.4,
    description: '暗色系项目管理仪表盘，毛玻璃侧边栏 + SVG 圆环进度图 + Kanban 看板 + 任务卡片 + 团队动态 + 截止日期追踪',
  },
  {
    id: 'sentinel-guard',
    title: 'SentinelGuard 零信任安全平台',
    category: 'landing',
    tags: ['零信任', '安全', 'SaaS', '暗色主题', '企业'],
    colors: ['#06060f', '#00d4ff', '#6366f1'],
    rating: 9.4,
    description: '零信任安全 SaaS 落地页，暗色科技风 + 电光青配色 + CSS 产品控制台 Demo + 六宫格特性 + 三栏定价',
  },
  {
    id: 'inkwell-editorial',
    title: 'InkWell 长文阅读体验',
    category: 'content',
    tags: ['长文阅读', '编辑设计', '排版', '字体', '沉浸式'],
    colors: ['#faf9f7', '#c9a96e', '#1a1a1a'],
    rating: 9.5,
    description: '沉浸式长文阅读体验，灵感来自 Medium/The Pudding，阅读进度条 + 浮动目录 + 首字下沉 + Pull Quote + CSS 几何插图 + Newsletter CTA',
  },
  {
    id: 'beverage-brand',
    title: 'Fizz & Folk 气泡饮品品牌',
    category: 'ecommerce',
    tags: ['电商', '气泡饮品', '品牌官网', '波浪设计', '欧洲风格'],
    colors: ['#FE3E29', '#F4F2EA', '#1A1A1A'],
    rating: 9.3,
    description: '西班牙手工气泡饮品品牌 — 波浪有机 Hero + 双色调撞色 + CSS 瓶身插画 + 无限 Marquee + 产品卡片网格 + Newsletter 订阅',
  },
  {
    id: 'courier-app',
    title: 'Courier 暗色邮件客户端',
    category: 'app',
    tags: ['邮件客户端', '暗色主题', '极简设计', '应用界面'],
    colors: ['#0A0A0A', '#5890E7', '#141414'],
    rating: 9.4,
    description: '暗色极简邮件客户端 — 三栏邮件 UI mockup + Serif Hero + 毛玻璃按钮 + 速度对比动画 + 键盘快捷键网格 + 安全特性展示',
  },
  {
    id: 'motion-studio',
    title: 'Kinetic Studio 动态设计工作室',
    category: 'creative',
    tags: ['动态设计', '视频制作', '暗色主题', 'Bento Grid', 'Marquee'],
    colors: ['#06060c', '#6366f1', '#ec4899'],
    rating: 9.4,
    description: '暗色系动态设计工作室落地页，浮动光球背景 + 渐变文字 Hero + Showreel 视频区 + CSS 时间线进度条 + Bento Grid 服务网格 + 作品展示 + Marquee 客户滚动',
  },
  {
    id: 'voltara-ev',
    title: 'Voltara Electric 电动汽车',
    category: 'industry',
    tags: ['电动汽车', '品牌落地页', '暗色主题', '科技', '汽车'],
    colors: ['#050508', '#00d4ff', '#ffffff'],
    rating: 9.5,
    description: '暗色科技风电动汽车品牌落地页，CSS 汽车剪影 + 电光青发光动效 + 车型矩阵卡片 + 续航环形进度条 + 轨道粒子动画',
  },
  {
    id: 'fintech-payment-landing',
    title: 'WeroPay 支付平台落地页',
    category: 'landing',
    tags: ['金融科技', '支付平台', 'B2B', '暖色调', 'Scrollytelling'],
    colors: ['#F9E9A9', '#FF678B', '#0d0d1a'],
    rating: 9.3,
    description: '暖色调金融科技支付平台落地页，淡黄 Hero + 深浅区块交替 + CSS 支付流转动画 + 智能仪表盘可视化 + 盾牌安全动效 + 三栏定价 + FAQ 手风琴',
  },
  {
    id: 'customer-stories',
    title: 'CaseFlow 客户故事集',
    category: 'content',
    tags: ['客户故事', '案例研究', '暗色主题', 'Grid 布局'],
    colors: ['#010314', '#6366f1', '#8b5cf6'],
    rating: 9.4,
    description: '暗色科技风客户故事集，3 列网格十字分隔线 + 半透明卡片叠加 + 紫色辉光 Hero + 数据统计条 + 推荐引言 + 脉冲发光 CTA',
  },
  {
    id: 'dev-portfolio',
    title: 'DevForge 创意开发者作品集',
    category: 'portfolio',
    tags: ['开发者', '作品集', '终端美学', '暗色主题'],
    colors: ['#08080d', '#00d4ff', '#a855f7'],
    rating: 9.5,
    description: '暗色系创意开发者作品集，终端风格 Hero + 打字机动画 + 项目网格渐变预览 + 技能进度条 + 时间线经历 + CSS 网格线背景',
  },
  {
    id: 'logistics-hero',
    title: 'FleetPulse 物流运输平台',
    category: 'industry',
    tags: ['物流运输', '工业风', '暗色主题', '行业垂直', '车队展示'],
    colors: ['#111111', '#2563eb', '#fafafa'],
    rating: 9.4,
    description: '工业风物流运输平台落地页，Barlow Condensed 超粗体标题 + 三步服务卡片 + 滚动字幕 + 浅色车队展示 + 时间线流程 + CSS 地图脉冲点',
  },
  {
    id: 'event-studio',
    title: 'Luminary 活动策划工作室',
    category: 'landing',
    tags: ['活动策划', '品牌活动', '沉浸式体验', '暗色主题', '企业'],
    colors: ['#131313', '#352CDB', '#E8E6E2'],
    rating: 9.4,
    description: '企业活动策划工作室落地页，灵感来自 Truck\'N Roll，超粗体大写标题 + 深浅区块交替 + 编号流程 + 作品画廊 + 客户评价',
  },
  {
    id: 'jewelry-luxe',
    title: 'LUMIÈRE 奢华珠宝商城',
    category: 'ecommerce',
    tags: ['珠宝', '奢华', '电商', '深色Hero', 'Marquee'],
    colors: ['#0a1628', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '奢华珠宝品牌电商，灵感来自 Tamannaah Fine Jewellery，深海军蓝 Hero + 菱形浮动动画 + 粒子闪烁 + Marquee 滚动 + 产品网格 + 品牌传承分栏 + 客户评价',
  },
  {
    id: 'lux-audio-studio',
    title: 'Lux Audio 音效工作室',
    category: 'creative',
    tags: ['音效设计', '暗色主题', '创意工作室', '波形动画', '横滚画廊'],
    colors: ['#06060c', '#ff6b35', '#06b6d4'],
    rating: 9.4,
    description: '暗色系音效设计工作室落地页，CSS 音频波形条动画 + 脉冲环形装饰 + 横向滚动画廊 + 毛玻璃导航 + 噪点纹理 + 四栏流程网格 + 客户评价',
  },
  {
    id: 'calendar-app',
    title: 'Chronos 日历与事件规划器',
    category: 'app',
    tags: ['日历', '事件管理', '暗色主题', '应用界面', '数据可视化'],
    colors: ['#0a0a12', '#6366f1', '#818cf8'],
    rating: 9.4,
    description: '暗色系日历与事件规划器，三栏应用布局 + 月视图网格 + 彩色事件标签 + 环形进度图 + 迷你日历 + 每周活动柱状图 + 新建事件弹窗',
  },
  {
    id: 'freelance-portfolio',
    title: 'Lena Voss 独立电影人作品集',
    category: 'portfolio',
    tags: ['电影', '作品集', '暗色主题', '衬线字体', '横向滚动'],
    colors: ['#0a0a0f', '#c9a96e', '#1a1a1a'],
    rating: 9.5,
    description: '暗色系独立电影人作品集，Playfair Display 衬线字体 + 胶片噪点纹理 + 横向滚动画廊 + 交错项目展示 + 毛玻璃导航',
  },
  {
    id: 'recipe-blog',
    title: 'TasteNote 美食食谱博客',
    category: 'content',
    tags: ['食谱', '美食博客', '编辑设计', '暖色调', '衬线字体'],
    colors: ['#faf8f4', '#3C2415', '#C9705B'],
    rating: 9.4,
    description: '暖色调美食食谱博客，DM Serif Display 衬线字体 + CSS 渐变食物插画 + 食谱网格 + 分类筛选 + Newsletter 订阅',
  },
  {
    id: 'design-marketplace',
    title: 'GridWork 设计素材商城',
    category: 'ecommerce',
    tags: ['设计素材', '电商', '瑞士风格', 'Mockup商城', '产品网格'],
    colors: ['#fafafa', '#1a1a1a', '#6366f1'],
    rating: 9.3,
    description: '瑞士风格设计素材商城，Space Mono 等宽字体编号系统 + 1px 网格布局 + 产品卡片 Hover 扫描线动画 + Tab 分类筛选 + Newsletter 订阅',
  },
  {
    id: 'luxury-hotel',
    title: 'Aurelio Resort 奢华度假酒店',
    category: 'industry',
    tags: ['奢华酒店', '意大利', '度假', '衬线字体', '暖色调'],
    colors: ['#f8f6f3', '#c4a882', '#1a1a1a'],
    rating: 9.5,
    description: '灵感来自 Relais Rossar 的奢华度假酒店，Playfair Display 衬线字体 + 暖色奶油底 + CSS 渐变客房画廊 + 暗色设施网格 + 编号体验列表 + 预订栏',
  },
  {
    id: 'vc-investment-landing',
    title: 'Meridian Capital 投资机构落地页',
    category: 'landing',
    tags: ['投资机构', '私募股权', '企业落地页', '编辑排版', '地图'],
    colors: ['#ffffff', '#C41E3A', '#0A0A0A'],
    rating: 9.4,
    description: '灵感来自 Tresmares Capital 的另类投资机构落地页，不对称大标题 Hero + 深色统计栏 + 投资方案卡片网格 + 欧洲地图脉冲动画 + 团队成员展示',
  },
  {
    id: 'saas-onboarding',
    title: 'Pulse SaaS 引导向导',
    category: 'app',
    tags: ['SaaS', 'Onboarding', '多步表单', '暗色主题', '向导'],
    colors: ['#0a0a12', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: 'SaaS 多步骤引导向导，灵感来自现代 SaaS 首次使用流程，步骤进度条 + 毛玻璃卡片 + 角色选择器 + 团队邀请 + 完成庆祝动画',
  },
  {
    id: 'sound-studio',
    title: 'Sonora Sound 音效设计工作室',
    category: 'creative',
    tags: ['音效设计', '创意工作室', '分屏布局', 'Marquee'],
    colors: ['#E8E4E0', '#0a0a0a', '#E85D4A'],
    rating: 9.4,
    description: '暖色调音效设计工作室，灵感来自 Field Day Sound，分屏 Hero + 品牌 Marquee + CSS 波形动画作品展示 + 客户评价',
  },
  {
    id: 'design-resources',
    title: 'DesignMint 设计资源目录',
    category: 'content',
    tags: ['资源目录', '设计工具', '内容策展', 'Marquee'],
    colors: ['#0d9488', '#06b6d4', '#fafbfc'],
    rating: 9.4,
    description: '精选设计资源目录，毛玻璃导航 + 渐变 Hero + 分类筛选 + 编辑精选 + 横向滚动热门 + 资源卡片网格 + Newsletter',
  },
  {
    id: 'space-tourism',
    title: 'Cosmos Express 太空旅行',
    category: 'industry',
    tags: ['太空旅游', '暗色主题', '科技', 'CSS动画', '沉浸式'],
    colors: ['#050510', '#00d4ff', '#8b5cf6'],
    rating: 9.5,
    description: '沉浸式太空旅游落地页，CSS 星空粒子背景 + 轨道环装饰 + CSS-only 行星插画 + 旅程时间线 + 定价三栏 + FAQ 手风琴',
  },
  {
    id: 'atelier-brand',
    title: 'MONO&CO 品牌设计工作室',
    category: 'portfolio',
    tags: ['品牌设计', '视觉识别', '作品集', '衬线字体', 'Marquee'],
    colors: ['#faf9f7', '#0f0f0f', '#c41e3a'],
    rating: 9.5,
    description: '品牌设计工作室作品集，灵感来自 Pentagram/Moving Brands，Playfair Display 衬线字体 + 深浅区块交替 + CSS 品牌视觉 + Marquee 客户滚动 + 案例详情 + 服务网格',
  },
  {
    id: 'sprout-ai',
    title: 'Sprout AI 可爱机器人伙伴',
    category: 'landing',
    tags: ['AI', '机器人', '落地页', '插画风格', '动画'],
    colors: ['#D1E3FF', '#4ade80', '#22d3ee'],
    rating: 9.4,
    description: 'AI 机器人伙伴落地页，灵感来自 Fauna Robotics，CSS 纯手绘机器人角色 + Blob 渐变背景动画 + 功能网格 + 使用步骤 + 用户评价',
  },
  {
    id: 'cinema-noir',
    title: 'FRAME 黑色电影数字体验',
    category: 'creative',
    tags: ['黑色电影', '暗色主题', 'CSS动画', '水平滚动', '电影'],
    colors: ['#08080d', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '暗色电影体验页，灵感来自 Awwwards 黑色电影美学，CSS-only 电影场景画廊 + 胶片齿孔 + 同心圆取景器 + 霓虹闪烁 + 雨中剪影 + 导演语录 + 档案网格',
  },
  {
    id: 'vinyl-record-store',
    title: 'Groove Vault 黑胶唱片商城',
    category: 'ecommerce',
    tags: ['黑胶唱片', '音乐商城', '暗色主题', 'Marquee', '复古'],
    colors: ['#0a0a0f', '#e8c547', '#1a1a24'],
    rating: 9.4,
    description: '暗色系黑胶唱片电商，灵感来自 Rough Trade/Amoeba Music，CSS 唱片旋转动画 + 唱片封套网格 + 流派筛选 + 热门发行 + 购物车浮层 + Newsletter',
  },
  {
    id: 'brutalist-agency',
    title: 'INDEX Studio 极简主义设计事务所',
    category: 'portfolio',
    tags: ['极简主义', 'Brutalist', 'Monospace', '收据风格'],
    colors: ['#f5f3ef', '#0a0a0a', '#ff3300'],
    rating: 9.4,
    description: '极简 Brutalist 设计事务所，灵感来自 Tikhon.io 收据美学，等宽字体排版 + 编号项目列表 + 角标记装饰 + 点状网格背景 + 分栏哲学 + 滚动渐入',
  },
  {
    id: 'code-monitor',
    title: 'CodeScope AI 代码监控仪表盘',
    category: 'app',
    tags: ['仪表盘', '开发者工具', '暗色主题', 'AI'],
    colors: ['#0a0b0f', '#6366f1', '#22d3ee'],
    rating: 9.5,
    description: 'AI 驱动的代码监控仪表盘，深色科技主题 + 侧边栏导航 + 错误追踪 + 代码 Diff 预览 + 性能图表 + 服务状态 + 实时活动流',
  },
  {
    id: 'pulsewire-digest',
    title: 'PulseWire 数字新闻杂志',
    category: 'content',
    tags: ['新闻杂志', '编辑设计', '媒体平台', '内容排版'],
    colors: ['#1d3557', '#e63946', '#457b9d'],
    rating: 9.3,
    description: '现代数字新闻杂志，固定侧栏导航 + 深色 Hero + 跑马灯新闻条 + 双栏卡片网格 + 深度报道特色行 + Newsletter 订阅',
  },
  {
    id: 'terrain-outdoor',
    title: 'Terrain 户外探险装备商城',
    category: 'ecommerce',
    tags: ['户外', '电商', '探险装备', '自然配色', 'Marquee'],
    colors: ['#1a1a18', '#5B7C4F', '#E8DCC8'],
    rating: 9.5,
    description: '高端户外装备电商，灵感来自 Balmoral Running，大地色系 + 等高线 SVG 背景 + 山脉剪影 Hero + 产品网格 + 品牌故事 + Marquee 滚动',
  },
  {
    id: 'music-festival',
    title: 'ECLAT 音乐节',
    category: 'creative',
    tags: ['音乐节', '活动', '暗色主题', 'CSS动画', '粒子效果'],
    colors: ['#06060c', '#ff2d78', '#00d4ff'],
    rating: 9.5,
    description: '沉浸式音乐节落地页，霓虹渐变 Hero + CSS 浮动光球 + 阵容网格 + 时间线日程 + 门票三栏 + Bento 体验区',
  },
  {
    id: 'chat-app',
    title: 'NexusChat 团队通讯',
    category: 'app',
    tags: ['聊天', '即时通讯', '暗色主题', '团队协作', 'Discord风格'],
    colors: ['#0a0a12', '#6366f1', '#818cf8'],
    rating: 9.5,
    description: '四栏团队通讯应用，灵感来自 Discord/Slack，服务器栏 + 频道列表 + 消息流 + 成员面板 + 代码块 + 表情反应',
  },
  {
    id: 'coworking-space',
    title: 'Luum Workspace 共享办公空间',
    category: 'industry',
    tags: ['共享办公', '联合办公', '品牌落地页', '温暖色调', '社区'],
    colors: ['#D4A843', '#1A1A1A', '#FAF6EE'],
    rating: 9.2,
    description: '温暖品牌风共享办公空间落地页，CSS几何插画Hero + 空间卡片 + 设施网格 + 暗色社区活动 + 会员评价',
  },
  {
    id: 'pet-luxe',
    title: 'PETLUXE 奢华宠物家居',
    category: 'ecommerce',
    tags: ['宠物', '奢华', '电商', '可持续', '衬线字体'],
    colors: ['#FAF7F2', '#214A4F', '#C4785B'],
    rating: 9.4,
    description: '奢华宠物家具品牌电商，灵感来自 ROOOF，Playfair Display 衬线字体 + 暖色大地调 + 横向滚动画廊 + 产品色板选择器 + 使命宣言',
  },
  {
    id: 'pulse-board',
    title: 'Pulse Board 任务管理平台',
    category: 'landing',
    tags: ['SaaS', '任务管理', '暗色主题', 'Linear风格', 'Bento Grid'],
    colors: ['#0a0a0f', '#6366f1', '#06b6d4'],
    rating: 9.5,
    description: '暗色系任务管理 SaaS 落地页，灵感来自 Linear.app，毛玻璃导航 + CSS 任务板 Mockup + Bento Grid 产品展示 + 径向渐变光晕 + 品牌信任条',
  },
  {
    id: 'ship-log',
    title: 'ShipLog 开发者更新日志',
    category: 'content',
    tags: ['更新日志', '开发者', '时间线', '版本发布', '代码高亮'],
    colors: ['#ffffff', '#6366f1', '#0f172a'],
    rating: 9.4,
    description: '开发者风格产品更新日志，灵感来自 Linear/Vercel Changelog，垂直时间线 + 渐变边框特色卡片 + 代码块语法高亮 + 标签筛选 + 滚动入场动画',
  },
  {
    id: 'forma-studio',
    title: 'Forma Studio 动态设计工作室',
    category: 'portfolio',
    tags: ['动态设计', '3D可视化', '暗色主题', '品牌动态', 'Marquee'],
    colors: ['#08080d', '#00e5ff', '#c9a96e'],
    rating: 9.5,
    description: '暗色电影感动态设计工作室，灵感来自 Ordinary Folk/Ragged Edge，超大 FORMA 渐变字体 Hero + CSS 网格渐变背景 + 脉冲光环 Showreel + 作品网格辉光效果 + Bento 服务网格含 3D 旋转立方体 + 客户 Marquee 滚动',
  },
  {
    id: 'parfum-noir',
    title: 'NOIR Parfum 奢华香水电商',
    category: 'ecommerce',
    tags: ['电商', '香水', '奢华', '暗色主题', '衬线字体'],
    colors: ['#08080d', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '暗色系奢华香水品牌电商，Playfair Display 衬线字体 + CSS 香水瓶造型 + 浮动金色粒子动画 + 调香故事 + CSS 植物插画成分展示',
  },
  {
    id: 'ecosystem-connect',
    title: 'NexusConnect 集成生态中心',
    category: 'landing',
    tags: ['SaaS', '集成', '生态', '开发者平台', '落地页'],
    colors: ['#0f172a', '#6366f1', '#ffffff'],
    rating: 9.4,
    description: 'SaaS 集成生态落地页，动态连接线背景 + CSS 几何图标集成卡片网格 + 药丸分类筛选 + 语法高亮 API 代码展示 + 使用步骤引导',
  },
  {
    id: 'infradocs-platform',
    title: 'InfraDocs 知识基础设施平台',
    category: 'landing',
    tags: ['SaaS', '开发者平台', '知识库', 'API文档', '暖色调'],
    colors: ['#fefdfb', '#6366f1', '#0e1111'],
    rating: 9.4,
    description: '开发者知识基础设施 SaaS 落地页，灵感来自 Mintlify，DM Serif Display 衬线标题 + 暖色奶油底 + 产品预览窗口 + Bento Grid 特性 + 动画计数器 + Marquee 滚动',
  },
  {
    id: 'lumen-awards',
    title: 'LUMEN Awards 数字设计大奖',
    category: 'creative',
    tags: ['设计大奖', '暗色主题', '金色配色', '典礼'],
    colors: ['#050508', '#c9a96e', '#6366f1'],
    rating: 9.5,
    description: '数字设计奖项典礼落地页，Playfair Display 衬线字体 + 金色奢华配色 + SVG 奖杯造型 + 分类网格 + Marquee 滚动 + 获奖者展示 + 时间线',
  },
  {
    id: 'typo-manifesto',
    title: 'TYPE 排版宣言',
    category: 'creative',
    tags: ['排版实验', '3D变换', '暗色主题', '字体设计'],
    colors: ['#0a0a0f', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: '暗色系排版实验页面，CSS 3D 透视变换 + 描边文字 + 渐变填充 + 字体标本网格 + 空间宣言 + scroll-snap 分段滚动',
  },
  {
    id: 'crm-dashboard',
    title: 'Pipeline CRM 客户关系管理',
    category: 'app',
    tags: ['CRM', '销售管理', '暗色主题', '仪表盘', '商机管道'],
    colors: ['#0b0e17', '#6366f1', '#10b981'],
    rating: 9.3,
    description: 'CRM 销售管理仪表盘，三栏布局 + 四阶段商机管道 Kanban + 统计卡片 + 活动动态 + 重点客户 + CSS 柱状营收图表 + 待办任务表',
  },
  {
    id: 'podcast-hub',
    title: 'PodWave 播客网络发现平台',
    category: 'content',
    tags: ['播客', '暗色主题', '玻璃拟态', '音频', '发现平台'],
    colors: ['#0f172a', '#6366f1', '#ec4899'],
    rating: 9.3,
    description: '播客网络发现平台，深色基底 + 紫粉橙渐变 + 玻璃拟态卡片 + CSS 音频波形动画 + 发光悬停 + 分类筛选 + 主播风采',
  },
  {
    id: 'lex-partners',
    title: 'Lex & Partners 现代律所',
    category: 'industry',
    tags: ['法律', '企业', '衬线字体', '金色配色', '专业服务'],
    colors: ['#0f172a', '#d4a853', '#ffffff'],
    rating: 9.2,
    description: '现代律师事务所官网，深海军蓝 + 金色强调 + 衬线字体 + 几何纹理背景 + 执业领域网格 + 合伙人风采 + 三城市办公室',
  },
  {
    id: 'h-scroll-portfolio',
    title: 'Kinetic Visions 水平滚动作品集',
    category: 'portfolio',
    tags: ['水平滚动', '作品集', '沉浸式', 'CGI', 'Motion'],
    colors: ['#08080c', '#ff4d00', '#00e5ff'],
    rating: 9.5,
    description: 'CGI 与动效设计工作室作品集，受 Cinética Studio 启发，水平滚动 7 屏全幅体验 + 浮动光球动画 + Syne 粗体字 + Marquee 无限滚动',
  },
  {
    id: 'displace-os',
    title: 'Displace OS 桌面风格作品集',
    category: 'portfolio',
    tags: ['macOS风格', '桌面隐喻', '玻璃拟态', '暖色调'],
    colors: ['#121212', '#f26522', '#2d1c18'],
    rating: 9.4,
    description: 'macOS 桌面隐喻风格创意作品集，受 Displace Agency 启发，菜单栏 + 玻璃拟态小部件 + 项目文件图标网格 + Dock 应用栏',
  },
  {
    id: 'obsidian-editorial',
    title: 'Obsidian Editorial 编辑设计工作室',
    category: 'portfolio',
    tags: ['单色系', '编辑设计', '极简主义', '大字号排版'],
    colors: ['#000000', '#ffffff', '#333333'],
    rating: 9.3,
    description: '单色系编辑设计工作室官网，受 OBSCURA 启发，80px+ 超大标题 + 戏剧性负空间 + 编号服务行 + 明暗交替分区',
  },
  {
    id: 'meditation-app',
    title: 'ZenMind 冥想正念应用',
    category: 'app',
    tags: ['冥想', '正念', '健康', '呼吸动画', '手机模型'],
    colors: ['#faf8f5', '#7c6cad', '#8fbc8f'],
    rating: 9.4,
    description: '冥想正念应用落地页，CSS 呼吸圆环动画 + 手机模型 App 预览 + 环境音效卡片 + 连续打卡日历 + 功能 Bento 网格',
  },
  {
    id: 'feastflow-delivery',
    title: 'FeastFlow 精选美食配送',
    category: 'industry',
    tags: ['美食配送', '外卖平台', '暗色主题', '暖橙色', '配送追踪'],
    colors: ['#0a0a0f', '#f59e0b', '#ef4444'],
    rating: 9.3,
    description: '现代美食配送平台，暗色底 + 暖橙强调 + 浮动粒子背景 + 搜索筛选 + 餐厅网格 + 特惠横滑 + 配送追踪进度条',
  },
  {
    id: 'streamvault',
    title: 'StreamVault 沉浸式流媒体',
    category: 'content',
    tags: ['流媒体', '视频平台', '暗色主题', '订阅定价', '环境光'],
    colors: ['#08080d', '#8b5cf6', '#ec4899'],
    rating: 9.4,
    description: '沉浸式流媒体平台，环境光球动画 + Hero 电影详情 + 内容横滑 + 分类网格 + 三栏订阅定价方案',
  },
  {
    id: 'plant-shop',
    title: 'Greenhouse 室内植物商店',
    category: 'ecommerce',
    tags: ['植物', '电商', '北欧风', '自然', '生活方式'],
    colors: ['#1a3a2a', '#4a7c59', '#faf8f0'],
    rating: 9.4,
    description: '北欧风室内植物电商，CSS 植物插画 + 暖奶油底 + 森林绿配色 + 产品网格 + 护理指南 + 月度订阅盒子',
  },
  {
    id: 'apex-motors',
    title: 'Apex Motors 奢华超跑品牌',
    category: 'industry',
    tags: ['汽车', '奢华', '暗色主题', '品牌体验', '超跑'],
    colors: ['#0a0a0a', '#8b0000', '#888c8f'],
    rating: 9.4,
    description: '奢华超跑品牌体验页，预加载动画 + 滚动字幕 + 性能数据栏 + 品牌哲学编号板块 + 车型展示网格 + 渐变光晕 CTA',
  },
  {
    id: 'lunar-21',
    title: 'Lunar 21 沉浸式太空体验',
    category: 'creative',
    tags: ['太空', '沉浸式', '编辑设计', '交互叙事', 'Canvas'],
    colors: ['#050508', '#b08d57', '#d4cfc4'],
    rating: 9.3,
    description: '沉浸式太空编辑体验，Canvas 星空背景 + CSS 月球渐变 + 首字母放大排版 + 任务时间线 + 全景月面荒原 + 数据卡片',
  },
  {
    id: 'interfere-saas',
    title: 'Interfere 编辑风格 SaaS 落地页',
    category: 'landing',
    tags: ['SaaS', '编辑风格', '产品UI', '代码监控', '等待列表'],
    colors: ['#faf9f7', '#2563eb', '#0d1117'],
    rating: 9.5,
    description: '编辑风格 SaaS 落地页，灵感来自 Interfere.com，Newsreader 衬线字体 + 嵌入式产品 UI Mockup + 编号步骤特性 + 代码 Diff 展示 + 对比表格',
  },
  {
    id: 'time-tracker',
    title: 'Ticky 时间追踪仪表盘',
    category: 'app',
    tags: ['时间管理', '暗色主题', '仪表盘', '计时器'],
    colors: ['#0b0e17', '#6366f1', '#06b6d4'],
    rating: 9.1,
    description: '暗色时间追踪仪表盘，实时计时器 + 今日记录 + 周报柱状图 + 项目进度 + 团队动态，玻璃拟态卡片设计',
  },
  {
    id: 'design-system-docs',
    title: 'Spectrum 设计系统文档',
    category: 'content',
    tags: ['设计系统', '文档', '组件展示', '色彩系统'],
    colors: ['#ffffff', '#6366f1', '#1e1e2e'],
    rating: 9.0,
    description: '设计系统文档页面，色彩色板 + 排版样例 + 组件实时预览 + 代码片段 + 间距可视化，Mintlify 风格',
  },
  {
    id: 'meridian-horology',
    title: 'Meridian Horology 瑞士腕表电商',
    category: 'ecommerce',
    tags: ['奢华腕表', '电商', '暗色主题', '瑞士制表', '衬线字体'],
    colors: ['#0a0a0a', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '暗色系奢华瑞士腕表电商，Playfair Display 衬线字体 + CSS 纯手绘表盘罗马数字 + 秒针旋转动画 + 品牌传承数据 + 工艺展示四宫格 + Marquee 滚动',
  },
  {
    id: 'supportflow',
    title: 'SupportFlow AI 客户支持平台',
    category: 'landing',
    tags: ['SaaS', '客户支持', 'AI', '暗色主题', 'Bento Grid'],
    colors: ['#08080d', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: '暗色科技风 AI 客户支持 SaaS 落地页，毛玻璃导航 + CSS 产品控制台 Mockup + Bento Grid 特性 + 流程步骤 + 客户评价 + 三栏定价',
  },
  {
    id: 'house-of-honey',
    title: 'House of Honey 室内设计工作室',
    category: 'industry',
    tags: ['室内设计', '编辑风格', '暖色调'],
    colors: ['#331917', '#EDCCBE', '#C4A265'],
    rating: 9.4,
    description: '编辑风格室内设计工作室，深棕暖米色调 + GPS 坐标元数据 + 编辑排版',
  },
  {
    id: 'focus-timer',
    title: 'ZenFlow 番茄钟专注计时器',
    category: 'app',
    tags: ['计时器', '专注', '暗色主题', '番茄钟', '环境音'],
    colors: ['#0a0f1e', '#ff6b6b', '#4ecdc4'],
    rating: 9.4,
    description: '暗色系番茄钟专注计时器，SVG 圆形进度环 + 会话类型切换 + 环境音网格 + 每日统计 + 毛玻璃卡片 + 键盘快捷键',
  },
  {
    id: 'virtual-exhibition',
    title: 'Luminous Boundaries 虚拟艺术展览',
    category: 'creative',
    tags: ['艺术展览', '沉浸式', '暗色主题', '金色配色', 'CSS艺术'],
    colors: ['#08080d', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '沉浸式虚拟艺术展览，Playfair Display 衬线字体 + 胶片噪点纹理 + CSS 抽象几何艺术画廊 + 艺术家声明 + 展览时间线',
  },
  {
    id: 'schemas-journal',
    title: 'Schemas of Uncertainty 学术期刊索引',
    category: 'content',
    tags: ['学术期刊', '水平滚动', '编辑设计', '衬线字体', '极简主义'],
    colors: ['#2C3829', '#FFFFFF', '#8B9A7E'],
    rating: 9.3,
    description: '学术期刊索引页，水平滚动列式布局 + Playfair Display 衬线字体 + 单色橄榄绿配色 + CSS 噪点纹理 + 交错淡入动画 + 移动端自适应',
  },
  {
    id: 'mono-grid',
    title: 'Mono Grid 编辑风作品集',
    category: 'portfolio',
    tags: ['作品集', '黑白主题', '编辑风', '编号网格', 'mix-blend'],
    colors: ['#000000', '#FFFFFF', '#666666'],
    rating: 9.3,
    description: '黑白单色编辑风作品集，灵感来自 Cathy Dolle，编号项目行列表 + mix-blend-difference 光标 + 列表/网格双视图 + 加载动画',
  },
  {
    id: 'wabi-ceramics',
    title: 'Wabi Ceramics 日式陶艺电商',
    category: 'ecommerce',
    tags: ['电商', '日式美学', '陶艺', '极简', '侘寂'],
    colors: ['#FAF7F2', '#8B7355', '#2C2420'],
    rating: 9.4,
    description: '日式侘寂美学陶艺电商，DM Serif Display 衬线字体 + CSS-only 陶瓷插画 + 暖色大地调 + 浮动装饰动画 + 产品网格 + 品牌哲学',
  },
  {
    id: 'brutalist-fashion',
    title: 'ATELIER NOIR 极简主义时装',
    category: 'ecommerce',
    tags: ['电商', '极简主义', 'Monochrome', 'Brutalist', '时装'],
    colors: ['#0a0a0a', '#f6f6f6', '#c9a96e'],
    rating: 9.4,
    description: '灵感来自 Bécane Paris 的极简主义时装电商，全大写等宽字体 + 严格单色系 + 6列编号产品网格 + CSS 服装剪影 + Marquee 滚动',
  },
  {
    id: 'film-screening',
    title: 'Lumière 策展电影放映',
    category: 'creative',
    tags: ['电影', '策展', '暗色主题', '金色配色', '影院'],
    colors: ['#08080d', '#c9a96e', '#f5f0eb'],
    rating: 9.5,
    description: '策展电影院体验页，Playfair Display 衬线字体 + 胶片齿孔装饰 + 胶片噪点纹理 + CSS 电影海报画廊 + 脉冲光晕动画 + 会员定价',
  },
  {
    id: 'codelens-review',
    title: 'CodeLens AI 代码审查平台',
    category: 'landing',
    tags: ['SaaS', 'AI', '开发者工具', '暗色主题', '终端美学'],
    colors: ['#0A0B0F', '#00D4FF', '#6366F1'],
    rating: 9.5,
    description: '暗色科技风 AI 代码审查 SaaS 落地页，终端风格 Hero Mockup + 语法高亮 PR Diff + 浮动光球动画 + CSS 几何图标特性网格 + 三栏定价',
  },
  {
    id: 'solace-spa',
    title: 'Solace 水疗养生度假村',
    category: 'industry',
    tags: ['水疗', '养生', '有机', '自然', '度假村'],
    colors: ['#7c9a82', '#faf8f4', '#c9a96e'],
    rating: 9.4,
    description: '高端水疗养生度假村落地页，有机 Blob 浮动动画 + 鼠尾草绿配色 + 深色护理卡片网格 + 纯 CSS 渐变体验画廊 + 客户评价',
  },
  {
    id: 'trading-terminal',
    title: 'Meridian 证券交易终端',
    category: 'app',
    tags: ['交易终端', '金融数据', '暗色主题', '实时行情', 'K线图'],
    colors: ['#08080f', '#6366f1', '#22c55e'],
    rating: 9.4,
    description: '暗色系证券交易终端，三栏布局 + CSS K线蜡烛图 + 订单簿深度可视化 + 滚动行情ticker + 模拟实时价格跳动 + 涨跌语义色',
  },
  {
    id: 'design-glossary',
    title: 'Nexicon 设计系统术语参考',
    category: 'content',
    tags: ['设计系统', '术语', '参考手册', '前端', '字母导航'],
    colors: ['#1e1b4b', '#6366f1', '#22d3ee'],
    rating: 9.3,
    description: '设计系统术语参考手册，覆盖色彩、排版、布局、动效四大领域 128 个术语，字母导航 + 实时搜索 + 分类筛选 + 可展开卡片',
  },
  {
    id: 'code-artist',
    title: 'Kai Nakamura 创意技术专家',
    category: 'portfolio',
    tags: ['创意技术', '作品集', '暗色主题', 'Canvas', '代码美学'],
    colors: ['#06060c', '#00e5ff', '#8b5cf6'],
    rating: 9.5,
    description: '暗色系创意技术专家作品集，Canvas 粒子连线背景 + 代码编辑器风格项目卡片 + 技能进度条 + 时间线经历 + Marquee 技术栈滚动',
  },
  {
    id: 'solar-energy',
    title: 'Solaire 清洁能源公司',
    category: 'industry',
    tags: ['太阳能', '清洁能源', '品牌落地页', '暖色调', '行业垂直'],
    colors: ['#F5A623', '#0A1628', '#22c55e'],
    rating: 9.4,
    description: '清洁能源品牌落地页，CSS 太阳轨道动画 + 日光金配色 + 深色统计条 + 服务网格 + 地球浮动动画 + 流程步骤 + 客户评价',
  },
  {
    id: 'smart-home-dashboard',
    title: 'NexaHome 智能家居仪表盘',
    category: 'app',
    tags: ['智能家居', 'IoT', '暗色主题', '设备控制', '毛玻璃'],
    colors: ['#0a0a12', '#6366f1', '#06b6d4'],
    rating: 9.5,
    description: '暗色系智能家居 IoT 仪表盘，左侧图标导航 + 设备控制卡片 + 温度调节器 + 摄像头扫描线动画 + 能耗柱状图 + 场景预设',
  },
  {
    id: 'ai-art-studio',
    title: 'Lumina AI 艺术创作平台',
    category: 'creative',
    tags: ['AI', '图像生成', '创意工具', '暗色主题', '渐变'],
    colors: ['#08080d', '#8b5cf6', '#ec4899'],
    rating: 9.5,
    description: '暗色系 AI 图像生成工具落地页，渐变文字 Hero + 提示词输入框脉冲发光 + CSS 生成艺术画廊 + 模型展示 + 三栏定价',
  },
  {
    id: 'nocode-builder',
    title: 'BuildFlow 无代码应用构建平台',
    category: 'landing',
    tags: ['无代码', 'SaaS', '可视化编辑器', 'AI辅助', '产品落地页'],
    colors: ['#6366f1', '#06b6d4', '#f8fafc'],
    rating: 9.5,
    description: '无代码应用构建平台落地页，CSS-only 产品编辑器 Mockup + 浮动协作光标 + 模板预览卡片 + 集成 Marquee + 三栏定价',
  },
  {
    id: 'illustrator-lookbook',
    title: 'Léa Moreau 插画师作品集',
    category: 'portfolio',
    tags: ['插画', '作品集', '暖色调', 'Masonry', '衬线字体'],
    colors: ['#FDF6EC', '#C2703E', '#2B2B2B'],
    rating: 9.4,
    description: '暖色调插画师作品集，Playfair Display 衬线字体 + Masonry 瀑布流作品网格 + CSS 渐变插画占位 + 滚动入场动画',
  },
  {
    id: 'media-kit',
    title: 'Meridian Labs 媒体资料包',
    category: 'content',
    tags: ['媒体资料包', '品牌资产', '新闻中心', '企业', '专业'],
    colors: ['#0A1628', '#2563EB', '#ffffff'],
    rating: 9.3,
    description: '科技企业媒体资料包，深海军蓝 Hero + Logo 变体展示 + 色彩面板 + 字体样例 + 团队卡片 + 媒体报道网格',
  },
  {
    id: 'nebula-canvas',
    title: 'Nebula Canvas 协作白板',
    category: 'app',
    tags: ['协作白板', 'SaaS', '实时协作', '思维导图', '暗色主题'],
    colors: ['#08080d', '#6366f1', '#06b6d4'],
    rating: 9.5,
    description: '暗色系协作白板 SaaS 落地页，灵感来自 Miro/FigJam，CSS 协作光标动画 + 浮动便利贴 Mockup + 思维导图可视化 + 集成 Marquee + 三栏定价',
  },
    {
    id: 'stride-lab',
    title: 'Stride Lab 运动鞋商城',
    category: 'ecommerce',
    tags: ['电商', '运动鞋', '暗色主题', '科技感', 'Marquee'],
    colors: ['#0a0a0a', '#00d4ff', '#00ff88'],
    rating: 9.4,
    description: '暗色科技风运动鞋电商，灵感来自 Icebug/Nike SNKRS，CSS 运动鞋剪影 + 几何装饰 Hero + 产品网格辉光悬浮 + 尺码选择器 + 分类 Marquee 滚动',
  },
  {
    id: 'community-hub',
    title: 'Community Hub 社区论坛',
    category: 'content',
    tags: ['社区', '论坛', '讨论', '开发者', '玻璃拟态'],
    colors: ['#fafbfc', '#6366f1', '#06b6d4'],
    rating: 9.3,
    description: '现代开发者社区论坛页面，CSS Grid 三栏布局 + 标签药丸系统 + 置顶帖子高亮 + 贡献者排行 + 浮动发帖按钮脉冲动画',
  },
  {
    id: 'heart-aerospace',
    title: 'Heart Aerospace 电动航空',
    category: 'industry',
    tags: ['航空', '清洁能源', '电动飞机', '品牌', '科技'],
    colors: ['#001489', '#3A8FBD', '#0A1628'],
    rating: 9.4,
    description: '电动航空品牌落地页，灵感来自 Heart Aerospace，CSS 天空渐变动画 Hero + 巨型响应式产品文字 + 浮动云层 SVG + 双栏特性展示 + 投资者 Logo 网格 + 毛玻璃导航',
  },
  {
    id: 'cycling-couture',
    title: 'BÉCANE 骑行时装',
    category: 'ecommerce',
    tags: ['电商', '骑行', '时装', '极简主义', '暗色主题'],
    colors: ['#0a0a0a', '#f6f6f6', '#b2b2b2'],
    rating: 9.3,
    description: '极简骑行时装电商，灵感来自 Bécane Paris，药丸形浮动导航 + 黑白两段式产品网格 + 全大写排版 + 粘性底部栏 + 品牌宣言区',
  },
  {
    id: 'terminal-dev-portfolio',
    title: 'Terminal Dev Portfolio 终端风格开发者作品集',
    category: 'portfolio',
    tags: ['终端', '暗色', '开发者', '代码美学'],
    colors: ['#0d1117', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: '终端/代码编辑器风格的开发者作品集，暗色主题 + 打字动画 + 代码面板卡片',
  },
  {
    id: 'gradient-saas',
    title: 'FlowMetrics 渐变网格 SaaS 分析平台',
    category: 'landing',
    tags: ['SaaS', '渐变', '毛玻璃', '分析平台'],
    colors: ['#6366f1', '#06b6d4', '#ffffff'],
    rating: 9.3,
    description: '动画渐变网格背景的 SaaS 落地页，毛玻璃卡片 + 仪表盘 Mockup + 三栏定价表',
  },
  {
    id: 'fragrance-atelier',
    title: 'ESSENCE 高端香水品牌数字体验',
    category: 'creative',
    tags: ['奢华', '香水', '暗色主题', 'CSS动画', '品牌体验'],
    colors: ['#c9a96e', '#0a0a0c', '#f5f0e8'],
    rating: 9.4,
    description: '高端香水品牌的沉浸式数字体验页，暗金配色 + CSS香水瓶可视化 + 浮动粒子 + 滚动渐显动画',
  },
  {
    id: 'flame-dating',
    title: 'Flame 约会应用落地页',
    category: 'landing',
    tags: ['约会', '社交', '暗色主题', '暖色调', '手机模型'],
    colors: ['#0a0a0f', '#ff6b6b', '#ff4081'],
    rating: 9.4,
    description: '现代约会应用落地页，暗色底 + 珊瑚粉暖色调 + CSS 手机模型滑动卡片 + 浮动爱心粒子 + 渐变文字 + 三栏定价',
  },
  {
    id: 'forkful-recipes',
    title: 'Forkful 美食食谱应用',
    category: 'app',
    tags: ['食谱', '健康', '暖色调', '膳食计划', '衬线字体'],
    colors: ['#faf8f4', '#e8614d', '#2c1810'],
    rating: 9.4,
    description: '美食食谱与膳食计划应用落地页，奶油暖色调 + DM Serif Display 衬线字体 + 食谱卡片网格 + 每周膳食日历 + 横向滚动主厨推荐',
  },
  {
    id: 'cocktail-bar',
    title: 'Nocturn 鸡尾酒吧',
    category: 'industry',
    tags: ['鸡尾酒吧', '暗色主题', '金色配色', '餐饮', '衬线字体'],
    colors: ['#08080d', '#c9a96e', '#faf8f5'],
    rating: 9.4,
    description: '高端鸡尾酒吧落地页，Playfair Display 衬线字体 + 暗色太空底 + 金色奢华配色 + 浮动光球动画 + 鸡尾酒菜单卡片 + Marquee 滚动 + 营业时间地址',
  },
  {
    id: 'drift-poetry',
    title: 'Drift — 沉浸式诗歌体验',
    category: 'creative',
    tags: ['沉浸式', '诗歌', '滚动动画', '暗色主题', '排版'],
    colors: ['#0a0a1a', '#d4a574', '#7a9e7e'],
    rating: 9.3,
    description: '全屏滚动诗歌体验，深海蓝底渐变至琥珀暖色，IntersectionObserver 文字交错淡入，纯 CSS 粒子漂浮背景，scroll-snap 逐节对齐，沉浸式文学叙事',
  },
  {
    id: 'minimal-designer-bio',
    title: 'Elara Chen 极简设计师个人主页',
    category: 'portfolio',
    tags: ['极简', '个人主页', '设计师', 'Bio', '暗色模式'],
    colors: ['#fafafa', '#171717', '#ffd7a8'],
    rating: 9.2,
    description: '极简设计师个人主页，672px 居中单列布局，Inter 字体 + 纯中性灰阶配色 + 暖色点缀，渐变头像 + 像素彩蛋 + 技能标签云 + Now 动态 + 邮件一键复制 Toast，完整暗色模式',
  },
  {
    id: 'maison-journal',
    title: 'Maison Journal 数字生活方式杂志',
    category: 'content',
    tags: ['杂志', '生活方式', '编辑设计', '衬线字体', '暖色调'],
    colors: ['#faf8f4', '#c2703e', '#7c9a82'],
    rating: 9.4,
    description: '高端生活方式数字杂志，灵感来自 Monocle/Wallpaper*，Playfair Display 衬线字体 + 暖色奶油底 + 陶土色配色 + 不对称文章网格 + 横向滚动编辑推荐 + 胶片噪点纹理 + 三大生活分类',
  },
  {
    id: 'neon-arcade',
    title: 'NeonVault VR 游戏中心',
    category: 'creative',
    tags: ['VR游戏', '暗色主题', '霓虹', '游戏', 'Bento Grid'],
    colors: ['#06060c', '#00f0ff', '#ff2d78'],
    rating: 9.5,
    description: '暗色赛博朋克风 VR 游戏中心落地页，Orbitron 科技字体 + 网格线背景 + 霓虹渐变标题 + 游戏卡片网格 + Bento 体验区 + 三栏定价',
  },
  {
    id: 'paws-shelter',
    title: 'Paws & Hope 宠物领养平台',
    category: 'industry',
    tags: ['宠物领养', '公益', '暖色调', '动物保护', '社区'],
    colors: ['#faf7f2', '#c67d5b', '#2d5a3d'],
    rating: 9.4,
    description: '暖色调宠物领养平台，DM Serif Display 衬线字体 + Blob 渐变浮动背景 + 宠物卡片网格 + 四步领养流程 + 成功故事 + 影响力数据',
  },
  {
    id: 'mailcraft-landing',
    title: 'MailCraft 邮件营销平台',
    category: 'landing',
    tags: ['SaaS', '邮件营销', '暗色主题', 'Bento Grid'],
    colors: ['#0a0a0f', '#6366f1', '#ff6b6b'],
    rating: 9.4,
    description: '暗色科技风邮件营销 SaaS 落地页，CSS 三栏邮件编辑器 Mockup + Bento Grid 特性 + 统计计数器动画 + 三栏定价',
  },
  {
    id: 'soleil-swim',
    title: 'Soléil 奢华度假时装',
    category: 'ecommerce',
    tags: ['电商', '度假时装', '奢华品牌', '衬线字体'],
    colors: ['#faf8f4', '#0a1628', '#e8614d'],
    rating: 9.5,
    description: '奢华度假时装品牌电商，CSS 多层渐变日落 Hero + Cormorant Garamond 衬线字体 + 产品网格 + Marquee 品牌价值 + 尺码指南手风琴',
  },
  {
    id: 'kaze-whisky',
    title: 'KAZE 日本威士忌电商',
    category: 'ecommerce',
    tags: ['电商', '威士忌', '奢华', '暗色主题', '日本品牌'],
    colors: ['#08080d', '#c9a96e', '#faf8f5'],
    rating: 9.5,
    description: '奢华日本威士忌品牌电商，暗色底 + 金色强调 + Playfair Display 衬线字体 + 年龄验证弹窗 + CSS 纯酒瓶造型 + 获奖 Marquee + 品鉴笔记强度条 + 传承故事双栏 + 工艺流程步骤',
  },
  {
    id: 'ai-design-journal',
    title: 'AI×Design Journal 数字编辑杂志',
    category: 'content',
    tags: ['编辑设计', '杂志', 'AI', '排版', 'Newsletter'],
    colors: ['#FAF8F4', '#C4583A', '#0A0A0F'],
    rating: 9.5,
    description: 'AI 与设计交汇的数字编辑杂志，DM Serif Display 衬线字体 + 暖色奶油底 + 不对称文章网格 + 浮动圆形装饰 + 药丸筛选 + 横向滚动深度阅读 + Pull Quote + 数据统计条',
  },
  {
    id: 'bento-portfolio',
    title: 'Kai Studio Bento Grid 作品集',
    category: 'portfolio',
    tags: ['作品集', 'Bento Grid', '开发者', '暗色主题', '热力图'],
    colors: ['#0a0a0f', '#06b6d4', '#8b5cf6'],
    rating: 9.5,
    description: 'Bento Grid 风格开发者作品集，灵感来自 2025 热门 Bento UI 趋势，9 个不等宽网格卡片 + GitHub 热力图 + 音乐等化器动画 + 毛玻璃卡片 + 渐变发光边框',
  },
  {
    id: 'ai-workspace',
    title: 'Neuron AI 工作台仪表盘',
    category: 'app',
    tags: ['AI', '仪表盘', '工作台', '暗色主题', '对话界面'],
    colors: ['#08080d', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: 'AI 工作台仪表盘，三栏布局对话界面 + 模型选择器 + Token 用量统计 + 代码高亮 + CSS 打字动画 + 毛玻璃面板',
  },
  {
    id: 'form-builder',
    title: 'FormFlow 表单构建器',
    category: 'landing',
    tags: ['SaaS', '表单', '交互式', '暗色主题', '落地页'],
    colors: ['#0a0a0f', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: '现代 SaaS 表单构建器落地页，灵感来自 Typeform/Tally，交互式表单预览自动轮播 + 毛玻璃导航 + 特性网格 + 集成展示 + 定价卡片 + 用户评价',
  },
  {
    id: 'hanami-kaiseki',
    title: 'Hanami 怀石料理',
    category: 'landing',
    tags: ['日式', '餐厅', '怀石料理', '暗色', '金色配色'],
    colors: ['#0a0a0a', '#c9a96e', '#faf8f4'],
    rating: 9.5,
    description: '高端怀石料理餐厅落地页，暗色太空底 + 金箔色装饰 + CSS 微粒点阵 + SVG 花枝 + 四季卡片 + 菜单时间线 + 预约系统',
  },
  {
    id: 'fleurette-atelier',
    title: 'Fleurette 花艺设计工作室',
    category: 'industry',
    tags: ['花艺', '法式', '浪漫', '有机设计', 'Marquee'],
    colors: ['#fdfbf8', '#c4756e', '#8fa584'],
    rating: 9.4,
    description: '法式花艺设计工作室落地页，CSS Blob 浮动动画 + CSS 花朵旋转 + 服务网格 + Marquee 画廊 + 推荐语 + 浪漫有机配色',
  },
  {
    id: 'api-forge',
    title: 'APIForge 开发者 API 控制台',
    category: 'app',
    tags: ['API', '开发者工具', '控制台', '暗色主题', '代码高亮'],
    colors: ['#0a0b10', '#6366f1', '#06b6d4'],
    rating: 9.5,
    description: '暗色系开发者 API 控制台，三栏布局端点导航 + 请求构造器 + JSON 语法高亮响应 + 方法变色选择器 + 键值对参数编辑器 + 闪烁光标终端效果',
  },
  {
    id: 'mindwell-tracker',
    title: 'MindWell 心理健康追踪',
    category: 'app',
    tags: ['Wellness', 'Dashboard', 'Mental Health', 'Mood Tracking', '冥想'],
    colors: ['#8b7ec8', '#7da87b', '#2d2b3d'],
    rating: 9.2,
    description: '薰衣草紫心理健康追踪仪表盘，侧边栏深色导航 + 三列网格布局，含 SVG 渐变圆环健康评分、情绪柱状图、CSS 呼吸动画冥想圆圈、日记写作区、活动时间线、周报洞察卡片和目标进度条',
  },
  {
    id: 'product-roadmap',
    title: 'Pulse 公开产品路线图',
    category: 'content',
    tags: ['路线图', 'SaaS', '公开透明', '投票', '看板'],
    colors: ['#08080d', '#6366f1', '#22c55e'],
    rating: 9.3,
    description: '暗色系公开产品路线图，灵感来自 Linear/Raycast，三列 Kanban 看板 + Feature 投票系统 + SVG 环形进度条 + 毛玻璃导航 + 标签筛选',
  },
  {
    id: 'design-tool-saas',
    title: 'Flux AI 创意设计平台',
    category: 'creative',
    tags: ['AI', '设计工具', '创意平台', 'SaaS', '暗色主题'],
    colors: ['#06060e', '#a78bfa', '#ec4899'],
    rating: 9.4,
    description: '暗色 AI 创意设计平台落地页，浮动光球动画 + 产品 Mockup 三栏设计工具界面 + 模拟协作光标 + AI 生成网格 + 功能卡片 + 定价方案',
  },
  {
    id: 'atelier-resonance',
    title: 'ATELIER RÉSONANCE 策略传播工作室',
    category: 'portfolio',
    tags: ['策略传播', '色块网格', '编辑风格', '暖色调', '底部导航'],
    colors: ['#A9553C', '#DDBDEA', '#245752'],
    rating: 9.4,
    description: '灵感来自 FORA Concept 的策略传播工作室，赤陶+薰衣草+深青三色无缝色块网格 + 底部固定导航 + Playfair Display 衬线字体 + 分屏案例研究 + CSS Marquee 客户滚动',
  },
  {
    id: 'silo-minimal',
    title: 'SILO 极简工业产品页',
    category: 'ecommerce',
    tags: ['极简', '工业', '产品页'],
    colors: ['#ffffff', '#000000', '#362E3D'],
    rating: 9.1,
    description: '极致极简工业产品页，纯黑白单色 + 三列产品网格 + 固定购物栏',
  },
  {
    id: 'file-accordion',
    title: 'File Accordion 文件档案馆',
    category: 'creative',
    tags: ['暗色', '手风琴', '拟物化'],
    colors: ['#1a1a1a', '#2563eb', '#059669'],
    rating: 9.3,
    description: '拟物化文件夹手风琴体验，暗色底 + 5色标签层叠 + 等宽字体档案风格',
  },
  {
    id: 'zen-flow-yoga',
    title: 'Zen Flow 瑜伽与正念工作室',
    category: 'landing',
    tags: ['瑜伽', '工作室', '正念', '暖色调', '呼吸动画'],
    colors: ['#7B8F6B', '#FAF6F0', '#2C2C2C'],
    rating: 9.4,
    description: '瑜伽与正念工作室落地页，Cormorant Garamond 衬线字体 + CSS 呼吸圆环动画 + 课程网格 + 7日时间表 + 导师卡片 + 三栏定价',
  },
  {
    id: 'ink-ritual',
    title: 'Ink Ritual 纹身艺术工作室',
    category: 'portfolio',
    tags: ['纹身', '作品集', '暗色主题', '工作室', '暗黑美学'],
    colors: ['#0A0A0A', '#C41E3A', '#C9A96E'],
    rating: 9.4,
    description: '暗色系纹身艺术工作室落地页，JetBrains Mono 标签 + 暗红强调 + 风格展示网格 + 纹身师团队 + 横滚画廊 + 流程步骤 + 三栏定价',
  },
  {
    id: 'api-reference',
    title: 'Arcline API 参考文档',
    category: 'content',
    tags: ['API文档', '开发者', '暗色主题', '参考手册'],
    colors: ['#0d1117', '#1f6feb', '#238636'],
    rating: 9.3,
    description: '暗色主题 API 参考文档，侧边栏导航 + HTTP 方法徽标 + 代码示例 + 参数表格',
  },
  {
    id: 'cat-cafe',
    title: 'Whiskers & Brew 猫咪咖啡馆',
    category: 'industry',
    tags: ['咖啡馆', '温暖', '可爱', '餐饮'],
    colors: ['#FFF8F0', '#C4704B', '#8B9E7C'],
    rating: 9.1,
    description: '温暖风格猫咪咖啡馆落地页，奶油色调 + 猫咪居民卡片 + 菜单 + 领养号召',
  },
  {
    id: 'velo-studio',
    title: 'VELO Studio 室内骑行工作室',
    category: 'industry',
    tags: ['健身', '骑行', '工作室', '暗色主题', '奢华'],
    colors: ['#0a0a0a', '#c9a96e', '#f5f0eb'],
    rating: 9.4,
    description: '暗色奢华室内骑行工作室落地页，Playfair Display 衬线字体 + CSS 径向渐变灯光 + 课程卡片 + 教练团队 + 三栏定价',
  },
  {
    id: 'momentum-habit',
    title: 'Momentum 习惯追踪应用',
    category: 'app',
    tags: ['习惯追踪', '健康', 'SaaS', '暖色调', '进度环'],
    colors: ['#faf8f5', '#6366f1', '#10b981'],
    rating: 9.4,
    description: '暖色调习惯追踪应用落地页，CSS App Mockup + SVG 进度环 + Bento Grid 特性 + 连胜日历 + 定价对比',
  },
  {
    id: 'tea-ceremony',
    title: 'Chado 日式茶道电商',
    category: 'ecommerce',
    tags: ['电商', '日式', '茶叶', '奢华', '衬线字体'],
    colors: ['#2d5a3d', '#c9a96e', '#faf8f4'],
    rating: 9.4,
    description: '日式茶叶品牌电商，DM Serif Display 衬线字体 + 深森林绿配色 + 浮动光球 Hero + 冲泡指南 + 品牌故事旋转装饰',
  },
  {
    id: 'compare-platform',
    title: 'StackCompare SaaS 产品对比页',
    category: 'content',
    tags: ['产品对比', 'SaaS', '定价', '玻璃拟态', '暗色主题'],
    colors: ['#0a0a1a', '#6366f1', '#7c3aed'],
    rating: 9.2,
    description: 'SaaS 产品对比页，深色主题 + 玻璃拟态卡片 + 功能矩阵表 + 月/年定价切换 + FAQ 手风琴',
  },
  {
    id: 'nexus-gallery',
    title: 'LUMINA 数字艺术展览',
    category: 'creative',
    tags: ['艺术展览', '画廊', '暗色主题', 'CSS生成艺术', '博物馆'],
    colors: ['#050510', '#d4a853', '#f5f0e8'],
    rating: 9.3,
    description: '数字艺术展览画廊，极深暗调 + 暖金色点缀 + CSS 生成抽象艺术 + 浮动几何装饰 + 展览时间线',
  },
  {
    id: 'music-artist-portfolio',
    title: 'KAEL 音乐艺术家作品集',
    category: 'portfolio',
    tags: ['音乐', '艺术家', '暗色主题', '电子音乐', '播放条'],
    colors: ['#0a0a0a', '#AAFF00', '#FF6B35'],
    rating: 9.5,
    description: '暗色系电子音乐艺术家作品集，灵感来自 Paul Kalkbrenner，解构排版 Hero + 浮动粒子 + 专辑网格 + 巡演日期表 + 横滚画廊 + 职业时间线 + 固定播放条',
  },
  {
    id: 'book-club',
    title: 'BookHaven 精品读书俱乐部',
    category: 'ecommerce',
    tags: ['读书俱乐部', '订阅', '暖色调', '书籍', '社区'],
    colors: ['#FFFDF5', '#FAED8F', '#3C2415'],
    rating: 9.4,
    description: '暖色调精品读书俱乐部，灵感来自 Aardvark Book Club，明黄渐变 Hero + 浮动书本动画 + 书籍网格 + 四步流程 + 流派标签云 + FAQ 手风琴',
  },
  {
    id: 'cacao-co',
    title: 'Cacao & Co 手工巧克力电商',
    category: 'ecommerce',
    tags: ['电商', '巧克力', '奢华', '暗色Hero', '衬线字体'],
    colors: ['#1a0e0a', '#c9a96e', '#faf5ee'],
    rating: 9.4,
    description: '奢华手工巧克力品牌电商，Cormorant Garamond 衬线字体 + 深巧克力棕配色 + CSS 巧克力条插画 + 可可粉粒子动画 + Marquee 产地滚动 + 品牌故事双栏 + 风味卡片',
  },
  {
    id: 'lumina-dental',
    title: 'Lumina Dental 现代牙科诊所',
    category: 'industry',
    tags: ['牙科诊所', '医疗健康', '预约系统', '行业垂直', '洁净设计'],
    colors: ['#0ea5e9', '#06b6d4', '#fafbfc'],
    rating: 9.4,
    description: '现代牙科诊所落地页，天蓝+青色洁净配色 + 浮动渐变圆形背景 + 服务网格 + 深色双栏关于我们 + 医疗团队 + 患者评价 + 联系预约表单',
  },
  {
    id: 'shipforge',
    title: 'ShipForge 云部署平台',
    category: 'landing',
    tags: ['SaaS', '开发者工具', '暗色主题', '终端美学', '部署平台'],
    colors: ['#0a0a0f', '#00d4ff', '#6366f1'],
    rating: 9.5,
    description: '暗色科技风云部署平台落地页，灵感来自 Vercel/Railway，终端打字机动画 Hero + Bento Grid 特性 + 部署流水线可视化 + 全球边缘网络地图 + 整合 Marquee + 三栏定价',
  },
  {
    id: 'annual-report',
    title: 'Meridian Group 年度可持续发展报告',
    category: 'content',
    tags: ['年报', '可持续发展', 'ESG', '数据可视化', '编辑设计'],
    colors: ['#0a0a0a', '#2d6a4f', '#b08d57'],
    rating: 9.5,
    description: '企业年度可持续发展报告，深黑底+可持续绿+金色双强调色。全屏 Hero + 关键指标数字滚动 + CEO 编辑式信件 + 三大支柱卡片 + 影响力数据 + ESG 数据表格 + 年表时间线',
  },
  {
    id: 'vault-app',
    title: 'CipherVault 密码管理器',
    category: 'app',
    tags: ['密码管理', '安全', '仪表盘', '暗色主题', '三栏布局'],
    colors: ['#0d1117', '#58a6ff', '#bc8cff'],
    rating: 9.4,
    description: 'GitHub 暗色风格密码管理器仪表盘，侧边栏分类导航 + 搜索过滤 + 18个真实密码卡片网格 + 密码强度指示器 + 右侧详情面板 + 键盘快捷键支持',
  },
  {
    id: 'product-designer-portfolio',
    title: 'Maren Vogt 产品设计师作品集',
    category: 'portfolio',
    tags: ['作品集', '产品设计', '暖色调', '衬线字体', '个人品牌'],
    colors: ['#FAF7F2', '#C2703E', '#8B6F47'],
    rating: 9.5,
    description: '暖色调产品设计师个人作品集，DM Serif Display 衬线字体 + 渐变网格动画 Hero + 6 宫格作品展示 + 服务卡片 + 滚动入场动画',
  },
  {
    id: 'type-specimen',
    title: 'Instrumenta 交互式字体展示',
    category: 'creative',
    tags: ['字体设计', '排版', '交互式', '暗色主题', '实时预览'],
    colors: ['#0A0A0F', '#6366f1', '#06b6d4'],
    rating: 9.5,
    description: '交互式字体展示页，巨型字母 Hero + 字重/字号实时滑块 + CSS Grid 字符集 + 段落排版样例 + OpenType 特性展示 + 色彩组合预览',
  },
  {
    id: 'ocean-autonomy',
    title: 'Ocean Autonomy 海洋自主机器人',
    category: 'industry',
    tags: ['海洋科技', '机器人', '产品展示', '工业'],
    colors: ['#0a1628', '#619785', '#BF5114'],
    rating: 9.5,
    description: '海洋自主机器人公司落地页，灵感来自 Seasats，深海蓝底 + 青蓝绿主色 + 橙色强调 + CSS 波浪动画 + 船舶轮廓 clip-path + 产品对比 + 3D 地球旋转',
  },
  {
    id: 'status-page',
    title: 'StatusPulse 服务状态页',
    category: 'content',
    tags: ['状态页', '服务监控', 'SaaS', '运维', '可用性'],
    colors: ['#f9fafb', '#10b981', '#6366f1'],
    rating: 9.3,
    description: '现代 SaaS 服务状态页，灵感来自 Statuspage.io/Instatus，90天uptime柱状图 + 组件状态网格 + 事件时间线 + 计划维护日历 + 订阅通知',
  },
  {
    id: 'mosaic-assets',
    title: 'Mosaic 数字资产管理系统',
    category: 'app',
    tags: ['资产管理', '暗色主题', '仪表盘', '设计工具', '素材管理'],
    colors: ['#0a0a12', '#6366f1', '#8b5cf6'],
    rating: 9.4,
    description: '暗色系数字资产管理系统，灵感来自 Eagle.cool，三栏布局 + 素材网格 + 标签筛选 + 右侧预览面板 + 色彩提取 + 存储统计',
  },
  {
    id: 'pulse-vr',
    title: 'Pulse VR 沉浸式虚拟现实体验',
    category: 'creative',
    tags: ['VR', '沉浸式', '科技', '创意'],
    colors: ['#050508', '#8b5cf6', '#06b6d4'],
    rating: 9.4,
    description: 'VR 体验平台落地页，深空黑底 + 紫色主色 + 青色辅助 + 浮动光球动画 + VR 头显轮廓 + 渐变文字 + 伪终端 UI + 定价方案',
  },
  {
    id: 'kaze-sake-brewery',
    title: 'KAZE 日本清酒酿造所',
    category: 'landing',
    tags: ['日本清酒', '落地页', '奢华', '日式美学', '衬线字体'],
    colors: ['#f5f0e8', '#0a0a0a', '#c9a96e'],
    rating: 9.5,
    description: '极简日式美学清酒酿造所落地页，Cormorant Garamond 衬线字体 + 巨型汉字水印 + 清酒系列展示 + 酿造流程四步骤 + 风土介绍 + 奶油底配金色强调',
  },
  {
    id: 'vertex-3d-portfolio',
    title: 'Vertex Studio 3D 艺术家作品集',
    category: 'portfolio',
    tags: ['3D艺术', '动态设计', '暗色主题', '赛博朋克', '作品集'],
    colors: ['#0a0a0f', '#8b5cf6', '#06b6d4'],
    rating: 9.5,
    description: '暗色赛博朋克风3D艺术家作品集，渐变光晕背景 + 浮动几何体 + 渐变填充文字 Hero + 精选项目双栏大卡片 + 6宫格项目网格 + 技能卡片 + 流程步骤 + 工具跑马灯',
  },
  {
    id: 'pawlished-grooming',
    title: 'Pawlished 宠物美容沙龙',
    category: 'industry',
    tags: ['宠物美容', '暖色调', '衬线字体', '行业垂直', '预约系统'],
    colors: ['#faf8f5', '#c4756e', '#8fa584'],
    rating: 9.4,
    description: '高端宠物美容沙龙落地页，DM Serif Display 衬线字体 + 暖奶油底赤陶配色 + CSS 浮动爪印肥皂泡动画 + 服务卡片网格 + 定价方案 + 团队展示 + 滚动渐入动画',
  },
  {
    id: 'cinevault',
    title: 'CineVault 电影流媒体平台',
    category: 'app',
    tags: ['流媒体', '电影', '暗色主题', '仪表盘'],
    colors: ['#0a0a0f', '#e50914', '#f5c518'],
    rating: 9.5,
    description: '暗色系电影流媒体平台，Netflix 风格 Hero + 继续观看进度条 + 热门排行数字叠加 + 评分最高网格 + 类型筛选药丸 + 滚动淡入动画',
  },
  {
    id: 'maison-boulangerie',
    title: 'Maison Boulangerie 法式手工面包店',
    category: 'ecommerce',
    tags: ['电商', '面包店', '法式', '暖色'],
    colors: ['#faf8f5', '#c9a96e', '#2c1810'],
    rating: 9.4,
    description: '法式手工面包店电商，Playfair Display 衬线字体 + 暖奶油底 + 金色强调 + 签名产品大卡片 + 产品网格 + 品牌故事同心圆动画 + 客户评价',
  },
  {
    id: 'augen-tech-landing',
    title: 'AUREN 硬件科技产品落地页',
    category: 'landing',
    tags: ['硬件科技', '产品落地页', 'Apple风格', '深浅交替'],
    colors: ['#0F1012', '#0071E3', '#F2F2F4'],
    rating: 9.2,
    description: 'AI 可穿戴设备硬件创业公司落地页，Apple 级深浅交替六段式布局 + 品牌蓝强调色 + CSS conic-gradient 旋转边框动画 + 纯 CSS 几何图标 + 毛玻璃导航栏',
  },
  {
    id: 'invoice-platform',
    title: 'BillFlow 智能发票平台',
    category: 'app',
    tags: ['仪表盘', '发票', 'SaaS', '暗色主题', '财务管理'],
    colors: ['#0a0a12', '#6366f1', '#06b6d4'],
    rating: 9.4,
    description: '暗色 SaaS 发票管理仪表盘，侧边栏导航 + 统计卡片 + 发票状态表格 + 客户头像 + 毛玻璃产品预览 + 三栏定价',
  },
  {
    id: 'synthwave-daw',
    title: 'SynthWave AI 音乐制作工作室',
    category: 'creative',
    tags: ['音乐制作', 'DAW', 'AI', '暗色主题', '霓虹'],
    colors: ['#05050a', '#ff2d78', '#00f0ff'],
    rating: 9.5,
    description: '赛博朋克风 AI 音乐制作工作室，CSS 等化器动画 + DAW 三栏界面预览（音轨+时间线+混音器）+ 音色包网格 + 霓虹渐变配色 + 三栏定价',
  },
  {
    id: 'writer-portfolio',
    title: 'Verba 作家 & 文案作品集',
    category: 'portfolio',
    tags: ['作品集', '文案写作', '编辑排版', '文学杂志', '衬线字体'],
    colors: ['#F7F3EC', '#14110E', '#C4552D'],
    rating: 9.4,
    description: '文学杂志风作家与品牌文案作品集，超大衬线标题 + 编号作品索引列表 + 引语跑马灯 + 服务卡片 + 暖米白纸张配色 + 首字下沉排版',
  },
  {
    id: 'trust-center',
    title: 'Aegis Trust Center 安全合规中心',
    category: 'content',
    tags: ['信任中心', '安全合规', '暗色主题', '数据表格', '状态监控'],
    colors: ['#0B1220', '#34D399', '#FBBF24'],
    rating: 9.3,
    description: '企业级安全信任中心，合规认证徽章 + 安全实践网格 + 文档库下载列表 + 子处理者表格 + 90 天 uptime 状态条 + FAQ 手风琴',
  },
  {
    id: 'verdant-farms',
    title: 'Verdant 城市垂直农场',
    category: 'industry',
    tags: ['农业科技', '垂直农场', 'IoT', '可持续', '绿色'],
    colors: ['#0B3D2E', '#2D8B4E', '#F5F0E6'],
    rating: 9.3,
    description: '智慧农业科技公司落地页，CSS 绘制垂直农场塔楼 + IoT 仪表盘 conic-gradient 环形仪表 + 种植品类 SVG 植物插画 + 可持续影响力对比条形图 + JS 数字滚动 + postevand 风格脚注编号',
  },
  {
    id: 'vista-eyewear',
    title: 'VISTA 视光眼镜工坊',
    category: 'ecommerce',
    tags: ['眼镜', '电商', '高端零售', 'SVG', '编辑排版'],
    colors: ['#16120D', '#8A4B23', '#F6F1E8'],
    rating: 9.4,
    description: '高端手工眼镜电商，6 款手绘 SVG 镜框线稿 + 脸型选型指南 JS 交互 tab + 镜片技术光路图解 + 玳瑁纹理 SVG pattern + Cormorant Garamond 衬线编辑排版',
  },
  {
    id: 'harbor-insurance',
    title: 'Harbor 保险科技落地页',
    category: 'landing',
    tags: ['保险科技', '金融', '交互计算器', '信任设计', 'SVG'],
    colors: ['#0E2A47', '#E86F4E', '#F7F2E9'],
    rating: 9.3,
    description: '现代 InsurTech 落地页，SVG 伞形主视觉 + 浮动保单卡片 + JS 交互式保费计算器（滑块实时精算）+ 三步理赔时间线与手机 mockup + 7 维度对比表 + 真实感数据细节',
  },
  {
    id: 'celeste-zodiac',
    title: 'CELESTE 星象馆 占星数字体验',
    category: 'creative',
    tags: ['占星', '星空', '交互星盘', '编辑排版', 'SVG'],
    colors: ['#0B1026', '#D4AF37', '#1B1449'],
    rating: 9.4,
    description: '天文古籍气质占星体验页，三层 box-shadow 繁星星空 + 交互式 SVG 十二星盘（点击切换 12 星座运势卡）+ SVG mask 月相图 + 行星过境时间线 + 首字下沉编辑叙事 + 5 组 CSS 动画',
  },
  {
    id: 'terra-ceramics',
    title: 'TERRA 窑火 陶艺工作室作品集',
    category: 'portfolio',
    tags: ['陶艺', '侘寂', 'CSS 器物', '编辑目录', 'clip-path'],
    colors: ['#F2EDE4', '#B4552D', '#1A1613'],
    rating: 9.3,
    description: '侘寂陶艺工作室作品集，编辑目录微标签体系 + 6 件纯 CSS 渐变器物（长颈瓶 / 茶叶罐 / 建盏 / 提梁壶 / 杯组 / 天目盘）+ mix-blend-mode Hero + clip-path 擦除悬停 + 四步成器时间线 + 展览反色列表',
  },
  {
    id: 'dialogue-interviews',
    title: 'DIALOGUE 对话录 深度人物访谈',
    category: 'content',
    tags: ['人物访谈', '瑞士排版', '微排版', '编辑设计', '问答'],
    colors: ['#F2F2F4', '#0F1012', '#E4451F'],
    rating: 9.3,
    description: '瑞士极简人物访谈杂志页，01/02/03 编号章节 + 发丝分割线 + 胶囊体系 + 16 层 CSS 抽象肖像（mix-blend-mode 合成）+ Q&A 节选排版 + 对谈索引悬停反转 + 主题筛选 + 无限 ticker',
  },
  {
    id: 'petit-lune-baby',
    title: 'Petit Lune 有机母婴精品店',
    category: 'ecommerce',
    tags: ['有机母婴', '田园编辑', '双色系统', 'CSS 产品图', '编辑式版式'],
    colors: ['#FCFBF6', '#45523E', '#EFF2E9'],
    rating: 9.3,
    description: '法式田园编辑部式有机母婴电商长页，墨绿一色贯穿奶油纸感底，6 件纯 CSS 渐变器物（连体衣/木摇铃/竹纤维包被/羊毛小兔/洗护瓶/安抚巾），scroll-snap 产品轮播 + 芥末荧光笔标题 + 月光通讯订阅，全平面无阴影胶囊按钮',
  },
  {
    id: 'aperture-editor',
    title: 'APERTURE 专业修图工作台',
    category: 'app',
    tags: ['修图工具', '暗色 UI', '三栏工作台', 'CSS 直方图', '胶片条'],
    colors: ['#121016', '#FF6B35', '#58C7C2'],
    rating: 9.3,
    description: '暗色专业修图工作台 App 界面：三栏布局（CSS 图标工具轨 + before/after 拖动对比画布 + 直方图/滑杆参数面板）与底部胶片条，附蒙版精修、批量预设、快捷键表特写区，照片全为 CSS 渐变绘制',
  },
  {
    id: 'wedding-estate',
    title: 'Verrière 婚礼庄园',
    category: 'industry',
    tags: ['婚礼场地', '庄园', '编辑排版', 'CSS 拱门', '时间轴'],
    colors: ['#F7F3EC', '#4C5346', '#B08D57'],
    rating: 9.4,
    description: '法式庄园婚礼场地长页：奶油白底 + 鼠尾草绿 + 香槟金，Cormorant Garamond 衬线大字，Hero 中央 CSS 玻璃花房拱门（网格钢骨线），三空间卡片 + 婚礼当日五段时间轴 + 横向影像画廊 + 预约看场表单',
  },
  {
    id: 'opera-season',
    title: 'Orphée 歌剧院演出季',
    category: 'creative',
    tags: ['歌剧院', '演出季', '剧场', 'CSS 座位图', '跑马灯'],
    colors: ['#0D0A10', '#6B1D2C', '#D9B878'],
    rating: 9.3,
    description: '歌剧院 2026 演出季官网：深墨紫黑 + 酒红幕布 + 香槟金高光，Hero 两侧 CSS 幕布褶皱 + 顶部闪烁灯泡，开幕大戏分栏 + 七场演出日历列表 + 三档季票 + CSS 手绘剧场座位图 + 剧目无限跑马灯',
  },
  {
    id: 'kairos-dance',
    title: 'KAIROS — Mira Solène 舞蹈编导作品集',
    category: 'portfolio',
    tags: ['作品集', '舞蹈', '当代舞', '编导'],
    colors: ['#f4f1ea', '#141210', '#c73e2a', '#16120e'],
    rating: 9.4,
    description: '当代舞编导 Mira Solène 的编舞作品集——瑞士编辑排版、纸张肌理背景、舞台光束与舞者剪影 tile 画廊，CSS-only 悬停展开作品概念',
  },
  {
    id: 'lingua-localization',
    title: 'LinguaLink — 让产品说 108 种母语',
    category: 'landing',
    tags: ['SaaS', '本地化', '翻译', '出海'],
    colors: ['#0a1628', '#0066ff', '#f5a623', '#ffffff'],
    rating: 9.3,
    description: '全球化本地化平台落地页——AI初译+母语译审+排版质检三轮闭环，108语种按地理区域分组的可视化网格与实时语言矩阵动画',
  },
  {
    id: 'research-lab-whitepaper',
    title: 'Lumen Research — 2025 年度前沿研究白皮书',
    category: 'content',
    tags: ['白皮书', '研究报告', '学术编辑', '年度报告'],
    colors: ['#1a1a2e', '#DBC895', '#64748b', '#f1f5f9'],
    rating: 9.3,
    description: '研究实验室年度白皮书落地页——暗色全屏Hero+等宽编号章节+4色进度条标识+关键指标网格+团队卡片，Source Serif 4 + JetBrains Mono 双字体学术出版系统',
  },
  {
    id: 'nordhaus-furniture',
    title: 'NORDHAUS 北欧设计家具商城',
    category: 'ecommerce',
    tags: ['电商', '家具', '北欧极简', '编辑排版'],
    colors: ['#ffffff', '#f5f8fa', '#212d3a', '#c89b6e'],
    rating: 9.3,
    description: '北欧设计家具画廊式电商——全400字重克制排版+纯CSS家具插画+悬停换色交叉淡入+发丝细线章节标签+编号系列条，Resident式"克制即奢华"目录美学',
  },
  {
    id: 'blue-reef-aquarium',
    title: 'Blue Reef 蓝湾海洋馆',
    category: 'industry',
    tags: ['海洋馆', '沉浸式', '文旅', '深海美学'],
    colors: ['#04121f', '#0e3b4f', '#2dd4bf', '#f5b971'],
    rating: 9.2,
    description: '深海海洋馆沉浸式官网——纯CSS水母漂浮+气泡上升+倾斜光柱+波浪分割线+剧场时刻表+票价卡片+守护深蓝公益数据，深海军蓝渐变+发光青生物荧光美学',
  },
  {
    id: 'inkwave-manga',
    title: 'INKWAVE 数字漫画出版平台',
    category: 'creative',
    tags: ['漫画出版', '创作平台', '暗色霓虹', '日式美学'],
    colors: ['#0b0b12', '#ff2e6d', '#19e3ff', '#ffd23f'],
    rating: 8.9,
    description: '数字漫画出版平台官网——纯CSS漫画封面+对话气泡拟声词阅读器模拟+竖排日文+速度线分镜格+作品库筛选榜单+出版流程时间线，墨黑底+霓虹粉青二次元夜色美学',
  },
  {
    id: 'sparkfund-crowdfunding',
    title: 'SparkFund 创意众筹平台',
    category: 'landing',
    tags: ['众筹平台', '渐变暗色', '玻璃拟态', '创意募资'],
    colors: ['#0b0722', '#ff7a2f', '#7c4dff', '#2ee6d6'],
    rating: 8.8,
    description: '创意众筹平台落地页——火焰渐变标题+3D倾斜项目卡+玻璃拟态悬浮卡+进度环动态填充+项目筛选网格+4步流程连线+FAQ手风琴，深紫夜空+火焰渐变"创意被点亮"美学',
  },
  {
    id: 'orbit-meet',
    title: 'Orbit Meet 视频会议协作空间',
    category: 'app',
    tags: ['视频会议', '暗色', '协作工具'],
    colors: ['#181824', '#ff4a36', '#8e8da0'],
    rating: 8.9,
    description: '视频会议协作应用界面——玻璃顶栏+侧边导航+加入会议卡+日程时间线+2×3视频会议室网格+控制栏+会议聊天右栏+能力标签跑马灯，深靛夜色#181824+橙红#FF4A36排版点缀的克制暗色美学',
  },
  {
    id: 'northlight-journal',
    title: '北光纪行 旅行摄影师田野日志',
    category: 'content',
    tags: ['编辑排版', '摄影日志', '图辑随笔'],
    colors: ['#ffffff', '#f74805', '#54a705'],
    rating: 8.9,
    description: '旅行摄影师田野日志图辑随笔——大字目录悬停换图+3:2左右交替图辑+发丝线田野笔记+大号引言+行程数据带+篇目寻路，纯白底+全粗体Helvetica+条目专属强调色的编辑目录美学',
  },
  {
    id: 'enigma-chamber',
    title: 'Enigma Chamber 沉浸式密室逃脱',
    category: 'creative',
    tags: ['暗色剧场', 'VCR 复古', '场馆预约'],
    colors: ['#000000', '#ffffff', '#ff3b30'],
    rating: 8.8,
    description: '密室逃脱场馆官网——VCR/CRT 监控美学：纯黑白舞台+扫描线颗粒+跑马灯+巨型频道数字+反色悬停+战绩榜单+场次预约，全大写等宽字体的剧场式沉浸体验',
  },
  {
    id: 'altitude-expedition',
    title: 'ALTITUDE — Elias Vent 山岳探险家作品集',
    category: 'portfolio',
    tags: ['联系表网格', '胶片编号', '远征档案'],
    colors: ['#f5f3f0', '#0c0c0c', '#c1272d'],
    rating: 8.9,
    description: '山岳探险家作品集——联系表式编辑排版：暖纸底+800字重大写+胶片编号图注+5列网格巨留白+纯CSS山峦剪影影像+发丝线远征年表，cubic-bezier(.77,0,.175,1)签名缓动语言',
  },
  {
    id: 'astral-observatory',
    title: 'ASTRAL 星空观测台',
    category: 'app',
    tags: ['暗色星空', '观测仪表盘', 'Canvas 星野'],
    colors: ['#05081a', '#7c6ff0', '#22d3ee'],
    rating: 9.1,
    description: '观星观测伴侣应用仪表盘——Canvas 星野闪烁+流星拖尾+SVG 星座连线发光星图+今夜指标卡+目标高度进度条+观测会话周计划+可筛选观测日志表格，深空蓝靛紫的科学可视化体验',
  },
  {
    id: 'willow-vet',
    title: 'Willow Veterinary 现代动物医院',
    category: 'industry',
    tags: ['暖色医疗', '行业垂直', '纯 CSS 插画'],
    colors: ['#faf5ec', '#22493a', '#d97757'],
    rating: 9.0,
    description: '宠物医院官网——奶油米+森林绿暖色治愈系：纯 CSS 摇尾宠物插画+浮动信息卡+服务跑马灯+三步就诊流程+医生团队卡+家长口碑引言+24h 急诊横幅，Fraunces 衬线的温柔行业垂直页',
  },
  {
    id: 'harmonia-instruments',
    title: 'HARMONIA 乐器工坊 — 手工乐器电商',
    category: 'ecommerce',
    tags: ['电商', '乐器', '编辑风', '手工工坊'],
    colors: ['#f5efe6', '#7b2d26', '#c8963e'],
    rating: 9.1,
    description: '手工乐器电商——奶油纸色+酒红+琥珀金的暖调唱片行美学：内联 SVG 乐器剪影（吉他/小提琴/钢琴/小号）+Hero 黑胶 SVG 渐变面板+关键词 Marquee+编号乐器网格+乐谱五线谱工艺故事+深色单品聚焦规格表+乐手评价+到店试奏双栏',
  },
  {
    id: 'marcel-hair-studio',
    title: 'MARCEL 高定美发沙龙 — 服务品牌落地页',
    category: 'landing',
    tags: ['落地页', '美发', '服务品牌', '高定沙龙'],
    colors: ['#faf6f0', '#1c1917', '#b08d57'],
    rating: 9.1,
    description: '高定美发沙龙落地页——暖白+铜金沙龙美学：杂志封面感 Hero（拱形画框+SVG 发丝侧影+浮动徽章）+编号服务菜单表+造型师团队三卡+不规则网格 Lookbook+深色数据条+三档会员卡+渐变预约面板',
  },
  {
    id: 'chef-portfolio',
    title: 'FEU — 主厨 Adrien Moreau 火焰料理作品集',
    category: 'portfolio',
    tags: ['作品集', '主厨', '餐饮', '编辑风'],
    colors: ['#f7f2e9', '#c84a24', '#17110b'],
    rating: 9.1,
    description: '米其林二星主厨个人品牌作品集——炭火暖调：超大衬线"火候/The Art of Fire"混排描边 Hero+旋转双环炭烧盘+食材 Marquee+三条理念描边大编号+招牌四味渐变餐盘卡+炉台履历时间线+深色主厨宣言与统计+媒体评价+私宴日程行式排版',
  },
  {
    id: 'datum-dataviz',
    title: 'DATUM — Anaïs Mercier 数据叙事 & 信息设计作品集',
    category: 'portfolio',
    tags: ['作品集', '数据可视化', '信息设计', '编号索引', 'SVG'],
    colors: ['#FAFAF7', '#6366f1', '#E4572E'],
    rating: 9.2,
    description: '信息设计师作品集——实验室图纸风：图纸网格 Hero（DATUM 描边混排+SVG 折线绘制动画）+编号项目索引 01/—08/（点击展开详情+跟随光标 SVG 迷你图表预览）+深色特写案例（168 格热力网格）+四步流程网格+获奖列表+双 Marquee+Mono/Dark 模式切换',
  },
  {
    id: 'season-almanac',
    title: 'THE SEASON — 2025/26 足球赛季数据年鉴',
    category: 'content',
    tags: ['数据年鉴', '体育编辑', '报纸排版', '数据图表', 'SVG'],
    colors: ['#F4F1E8', '#0B3D2E', '#C9A227'],
    rating: 9.2,
    description: '足球赛季数据年鉴——报纸编辑风：双线报头+衬线斜体刊名+头条（首字下沉导语+SVG 球场传球路线动画）+6 格数据条+最终积分榜（Form 战绩点阵+冠军金/降级橙标记）+射手榜条形图+补时进球柱图+xG 偏差散点矩阵+赛季时间线+编辑部长读专栏卡+深绿订阅面板',
  },
  {
    id: 'nominal-ai',
    title: 'Nominal AI 财务自动化平台',
    category: 'landing',
    tags: ['AI', '财务', 'SaaS', '企业级'],
    colors: ['#6366f1', '#4a7c59', '#c9a96e'],
    rating: 9.5,
    description: '企业级 AI 财务自动化 SaaS 落地页——毛玻璃导航+暗色 Hero（浮动状态徽章+产品模拟界面）+信任栏+三栏特性+四步流程+数据统计+Tab 深度功能+客户评价+三栏定价+CTA，靛蓝紫主色+鼠尾草绿+金色强调交替背景',
  },
  {
    id: 'reelcraft-ai',
    title: 'ReelCraft AI 视频创作平台',
    category: 'creative',
    tags: ['AI', '视频', '创意', '暗色主题'],
    colors: ['#08080d', '#c9a96e', '#00d4ff'],
    rating: 9.5,
    description: '电影级 AI 视频创作平台——全屏暗色 Hero（镜头光晕+胶片噪点纹理）+视频展示网格+四步生成流程+风格画廊横向滚动+Bento 特性+三栏定价+粒子 CTA，深空黑+金色强调+电光蓝的首映级视觉',
  },
  {
    id: 'minilab-science',
    title: 'MINILAB — 儿童科学探索馆',
    category: 'industry',
    tags: ['儿童教育', '科学馆', '趣味几何', '明亮配色'],
    colors: ['#FFF6E9', '#182440', '#FF6B4A'],
    rating: 9.2,
    description: '儿童科学探索馆官网——温暖包豪斯几何风：吸顶导航+Hero 纯 CSS 轨道场景（行星绕轨+漂浮几何）+反白数据条+展厅 6 宫格+工作坊时间表+参观信息三栏+家长评价+FAQ 手风琴+珊瑚橙 CTA，奶油底+墨蓝+四点缀色',
  },
  {
    id: 'medika-pharmacy',
    title: 'MEDIKA — 数字药房',
    category: 'app',
    tags: ['数字医疗', '用药管理', '移动应用', '清爽UI'],
    colors: ['#F4F7F6', '#10352E', '#0E9F6E'],
    rating: 9.2,
    description: '数字药房应用展示页——清爽现代医疗风：Hero 纯 CSS 手机 mockup（用药卡+进度环+提醒列表）+数字信任条+Bento 功能网格+三步流程+健康数据面板模拟+三栏定价+用户评价+FAQ+下载 CTA，薄荷绿+淡紫+琥珀点缀',
  },
  {
    id: 'avifauna-guide',
    title: 'AVIFAUNA — 鸟类野外图鉴',
    category: 'content',
    tags: ['博物图鉴', 'HUD标注', '等宽排版', 'CSS网点'],
    colors: ['#080808', '#F7F8F9', '#FF6B35'],
    rating: 9.2,
    description: 'HUD 风格鸟类野外图鉴——大标题 Hero（四角图版标注+标本统计条）+6 种鸟类内联 SVG 标本卡+翼型解剖图解（mask 圆形揭示动画）+迁徙路线虚线动画+鸣叫频谱条+分类检索表+物候时间线，近黑底+单色白线+观测橙点缀，CSS 网点制版质感',
  },
  {
    id: 'volta-electronics',
    title: 'VOLTA — 精品数码生活商店',
    category: 'ecommerce',
    tags: ['数码电商', '双色系统', '发丝线排版', 'CSS产品图'],
    colors: ['#F8F7EE', '#1664EB', '#35342C'],
    rating: 9.1,
    description: '精品数码电商长页——超大紧排 Hero（CSS 环绕 orbit 装饰+SVG 产品剪影）+服务承诺跑马灯+六款产品网格（售罄灰阶卡）+Halo Pro 旗舰深潜区+配件横向滑轨+评价背书+会员四宫格+Newsletter+超大字标页脚，暖米白×电光蓝严格双色，零圆角零阴影',
  },
  {
    id: 'halloway-auctions',
    title: 'HALLOWAY — 当代艺术拍卖行',
    category: 'ecommerce',
    tags: ['拍卖行', '有机遮罩', '实时出价', '编辑排版'],
    colors: ['#F5F2EA', '#14120F', '#D93A1E'],
    rating: 9.3,
    description: '艺术拍卖行长页——拍卖跑马灯+超大紧排 Hero（落槌倒计时+blob 遮罩主拍品）+精选拍品网格（6 件内联 SVG 抽象艺术）+墨黑反转 LIVE 竞投区（实时出价流）+竞投流程描边大数字+拍卖日历 hover 反色+私人洽购衬线引言+超大字标页脚，骨白×墨黑+拍卖朱红点缀',
  },
  {
    id: 'athlete-portfolio',
    title: 'MATEO SILVA 足球运动员官网',
    category: 'portfolio',
    tags: ['运动员官网', '体育数据', '计分牌跑马灯', '描边数字'],
    colors: ['#0B1512', '#F4F1E8', '#D8FF3E'],
    rating: 8.7,
    description: '足球运动员个人品牌长页——巨型 Anton 紧排标题 + 描边"10"球衣号码水印 + 荧光青柠计分牌跑马灯 + 生涯数据卡与逐赛季进球柱状图 + 签名时刻横滚渐变卡 + 生涯轨迹数据表格 + 场下品牌伙伴 + 明黄 CTA 大块 + 超大描边字标页脚，夜场球场黑 × 看台奶油白',
  },
  {
    id: 'encore-tickets',
    title: 'ENCORE 演出票务平台',
    category: 'landing',
    tags: ['票务平台', '演出娱乐', '撕边票根', '选座图'],
    colors: ['#120B16', '#FF3D6E', '#FFB03A'],
    rating: 8.2,
    description: '演出票务平台落地页——剧场夜紫渐变 Hero + SVG 旋转环绕徽章 + 搜索栏 + 本周热售演出卡网格（CSS 海报渐变封面）+ 撕边电子票根/手机票夹/可视化选座三大体验 + 主题合辑横滑 + 米黄反转数据区 + 明黄场馆入驻区 + 描边字标页脚，夜紫黑 × 舞台品红 × 灯光琥珀',
  },
  {
    id: 'drivehaus-rental',
    title: 'DRIVEHAUS 精品租车',
    category: 'industry',
    tags: ['租车平台', '德式工业精密', '预订表单', 'SVG 车形剪影'],
    colors: ['#101214', '#F2F0EC', '#FF5C1A'],
    rating: 8.9,
    description: '汽车租赁平台长页——德式工业精密排版：巨型 DRIVE. YOUR WAY. 描边混排标题 + 12 列网格底纹 + 拟物预订表单 + SVG 几何车形剪影车队卡 + 01/02/03 描边编号流程 + 保障图标网格 + 会员三档定价 + 城市跑马灯 + 口碑卡 + 巨字 CTA 页脚，沥青黑 × 高能橙',
  },
  {
    id: 'metro-pulse',
    title: 'MetroPulse 城市出行',
    category: 'app',
    tags: ['出行导航', '实时数据', '深色 UI', '地铁线路', '应用官网'],
    colors: ['#0b0d12', '#c8f542', '#ff4d5e'],
    rating: 9.3,
    description: '城市出行导航应用官网——深空蓝黑 + 荧光青柠：旋转地铁线 Hero 装饰 + 渐变描边路线规划器 Mockup + 六宫格特性 + 实时到站看板（拥挤度三色徽章）+ 纯 CSS 手机 App Mockup（发光站点地图）+ 数字统计带 + 渐变 CTA',
  },
  {
    id: 'taste-quiz',
    title: 'VIBE CHECK 设计人格测评',
    category: 'creative',
    tags: ['互动测评', 'Neo-Brutalism', '编辑设计', '复古印刷', '交互问答'],
    colors: ['#f4efe6', '#e8442e', '#d8f24a'],
    rating: 9.4,
    description: '互动测评体验页——复古印刷海报风：斜切酸绿色块 Hero + 悬浮数据卡 + 六题全 JS 状态机问答（进度条/选项状态/前后导航）+ 动态人格结果档案（动画数据条）+ 四人格反色画廊 + 硬阴影 Neo-Brutalism 卡片体系',
  },
  {
    id: 'harvest-market',
    title: 'Harvest Market 都市生鲜超市',
    category: 'ecommerce',
    tags: ['电商', '生鲜超市', '瑞士极简', '农场溯源', '产品网格'],
    colors: ['#0F0F0F', '#F0F1EF', '#2E7D32'],
    rating: 9.3,
    description: '都市有机生鲜超市电商——postevand 式瑞士极简：黑白灰 + 1px 黑线母题 + 84px 巨字 Hero「从田野 到餐桌」+ 六品类横条 + 8 SKU 产品网格（线描 SVG 果蔬 + 白底价格条）+ 指针注释食材溯源拆解 + 配送承诺大数字栏 + 主厨推荐 + 超大 wordmark 页脚',
  },
  {
    id: 'nova-mobile',
    title: 'Nova Mobile 运营商套餐',
    category: 'industry',
    tags: ['电信套餐', '定价卡', '深紫渐变', '数据可视化', '手风琴'],
    colors: ['#170B2E', '#1E6EF3', '#F7F5F2'],
    rating: 9.3,
    description: '移动通信运营商套餐页——深靛紫渐变 + 亮蓝强调：信号波 SVG Hero + 月付/年付切换（8 折价格过渡）+ 4 张套餐卡（推荐款渐变描边高亮）+ 8 行发丝线对比表 + 权益动效插画 + 抽象城市覆盖地图（脉冲信号点）+ 口碑数据 + FAQ 手风琴 + 超大 NOVA wordmark',
  },
  {
    id: 'playform-toys',
    title: 'Playform 设计积木玩具商店',
    category: 'ecommerce',
    tags: ['电商首页', '玩具品牌', '北欧极简', 'SVG 插画', '交互组件'],
    colors: ['#FFFFFF', '#EF6B6B', '#272727'],
    rating: 9.1,
    description: '设计师积木玩具电商首页——北欧白场 + 珊瑚红强调：浮动 SVG 玩具剪影 Hero + 年龄分段选择器（圆形滑柄）+ 6 款玩具卡网格（全 inline SVG 插画）+ 三条编号设计理念 + 旗舰形状分拣器宽幅 + 家长口碑 + 三档礼盒订阅切换 + Newsletter + 深色页脚',
  },
  {
    id: 'cirrus-airways',
    title: 'Cirrus Airways 精品航司预订',
    category: 'industry',
    tags: ['航空公司', '机票预订', '双色极简', '行业垂直', '大字排版'],
    colors: ['#F5F3F0', '#0C0C0C', '#E8E4DE'],
    rating: 9.1,
    description: '精品区域航司预订页——严格双色排版语言：巨型全大写 Hero + 航班搜索（单程/往返/多程 tab + 舱位分段 + snap-underline 表单）+ 今日离港看板（hover 反色）+ 热门航线错位网格 + 三舱位对比（登机牌发丝线）+ 反转深色 count-up 数据带 + CIRRUS CLOUD 会员 + FAQ 手风琴 + 超大 wordmark 页脚',
  },
  {
    id: 'ironside-fc',
    title: 'Ironside FC 足球俱乐部',
    category: 'industry',
    tags: ['足球俱乐部', '比赛日视觉', '工业复古', '体育编辑', '大字排版'],
    colors: ['#14110F', '#E8552F', '#F2EBE0'],
    rating: 9.2,
    description: '工业遗产足球俱乐部官网——锻造橙×墨黑×暖米白比赛日赛刊视觉：危险条纹 Hero + 实时倒计时数字盒 + 橙色比分跑马灯 + 8 行赛程表（hover 整行反色）+ 球衣号码球员卡 + 01/02/03 编号俱乐部史 + count-up 荣誉数据带 + 三档季票排版块 + 纯 CSS 商品块 + 巨型字标页脚',
  },
  {
    id: 'elmsworth-library',
    title: 'Elmsworth 城市图书馆',
    category: 'content',
    tags: ['图书馆', '文化机构', '编辑排版', '复古档案', '暖色纸质'],
    colors: ['#F6F1E7', '#22372E', '#8C2F39'],
    rating: 9.3,
    description: '城市图书馆官网——暖色纸质档案编辑风：书脊 CSS 插画 Hero + NOW SHELVING 跑马灯 + 5 张打孔杜威目录卡（旋转 AVAILABLE/ON LOAN 印章）+ 01-04 服务编号行 + 活动时间线 + 拱窗阅览室三栏 + count-up 数据带 + 借书证卡片特写（条形码 + DATE DUE 双印章）+ 巨型 serif 字标页脚',
  },
  {
    id: 'night-signal-fm',
    title: 'NIGHT SIGNAL 夜航电台',
    category: 'creative',
    tags: ['电台广播', '深夜文化', '编辑排版', '大字衬线', '节目表'],
    colors: ['#F4F0E9', '#16130F', '#E2482F'],
    rating: 9.0,
    description: '深夜独立电台官网（FM 88.3）——编辑式大字排版：ON AIR 脉冲吸顶页眉 + 巨型衬线 Hero + NOW PLAYING 直播卡（CSS 均衡器）+ 频率刻度尺装饰 + NOW BROADCASTING 跑马灯 + 7 天 Tab × 29 档周节目表（hover 反色）+ DJ 字母组合卡 + 深夜蓝存档区（scanline 纹理）+ count-up 数据带 + snap-underline 订阅表单 + 发射站遥测巨型字标页脚',
  },
  {
    id: 'blackwood-finch',
    title: 'Blackwood & Finch 律师事务所',
    category: 'landing',
    tags: ['律师事务所', '专业服务', '编辑排版', '大字衬线', '商事法律'],
    colors: ['#F5F1E7', '#1C2B26', '#B08D57'],
    rating: 9.2,
    description: '精品商事律所落地页——编辑式权威排版：衬线字标吸顶页眉 + 巨型衬线 Hero（斜体强调词 + 发丝线元数据行）+ 深墨绿 count-up 数据带 + 01–05 编号业务领域行（hover 铜色侧条）+ 案件成果编辑表（mono 案号）+ 合伙人字母组合卡 + 超大斜体 pull-quote + 深色咨询表单带 + FAQ 手风琴 + 巨型字标页脚',
  },
  {
    id: 'heartwood-joinery',
    title: 'HEARTWOOD 精工木作',
    category: 'portfolio',
    tags: ['木作工坊', '榫卯', '纯CSS木纹', '匠人作品集', '暖色纸质'],
    colors: ['#F5F3F0', '#0C0C0C', '#6B4226'],
    rating: 9.3,
    description: '全手工榫卯定制家具匠人作品集——四种纯 CSS 木纹变量（白橡/黑胡桃/樱桃/榆木多层 repeating-linear-gradient 纹理）+ 木料样板横条 + NO.001–004 编号作品条目（榫型微标签 + 制作笔记）+ 深色四道工序区（描边镂空大编号 + 工具 chips）+ 木料规格卡（产地/Janka 硬度/纹理）+ 匠人履历 count-up + 四步定制流程 + 巨型字标页脚',
  },
  {
    id: 'opsdeck',
    title: 'OPSDECK 智能仓储与库存运营中枢',
    category: 'app',
    tags: ['仓储管理', '暗色仪表盘', '数据可视化', '热力图', '工业 UI'],
    colors: ['#0D1117', '#161B22', '#F5A623'],
    rating: 9.2,
    description: '暗色仓储运营仪表盘（GitHub Dark 工业配色）——KPI count-up 四格统计行 + 仓库区位纯 CSS 热力图（A-D×1-8 库位占用矩阵 + 渐变图例）+ 低库存告警流 + SKU 库存明细表（状态 pill）+ 近 7 日出入库 CSS 双色柱状图 + 今日待收货 + 系统实况状态栏（ONLINE 呼吸点/延迟/版本号）',
  },
  {
    id: 'marginalia-press',
    title: 'MARGINALIA PRESS 独立出版社',
    category: 'content',
    tags: ['出版', '书籍目录', '三主题切换', '编辑排版', '纸质纹理'],
    colors: ['#F2EDE2', '#1A1512', '#B4432E'],
    rating: 9.4,
    description: '独立思想出版社书籍目录——Morning/Noon/Night 三主题一键换肤 + SVG 噪点纸纹 + 括号 mono 标签系统 + Open Book 对开书摘查看器（翻页 + 粉/黄荧光笔）+ 边注批注 + 8 册 CSS 立体书封书架（4 种封面装饰变体 + hover 立起 + 分类筛选）+ 出版人自述双栏首字下沉 + 四步造书工艺行 + 深色影像/音频区 + count-up 数据带 + 巨型描边字标页脚',
  },
  {
    id: 'cinefield',
    title: 'CINEFIELD — 25,000 部电影星图选片器',
    category: 'creative',
    tags: ['互动选片', 'Canvas 星图', '暗色数据艺术', '酸性绿', '交互工具'],
    colors: ['#070B08', '#C8F542', '#F6F8F2'],
    rating: 9.3,
    description: '电影星图选片器「今晚看什么」数据艺术体验——引号巨字 Hero（描边/实心/酸绿混排）+ 波纹暗绿预告卡 + 终端风选片台（氛围/时长/年代三行预设单选卡 + 白色全宽生成按钮）+ 动态片单卡（渐变海报 + SVG 匹配环 + 换一批）+ 全幅 Canvas 560 星点星图（星座连线/流星/鼠标视差/HUD 四角标注/悬停 tooltip）+ 影史地层柱状图 + 流派分布条 + 三步描边大编号 + count-up 数据带 + 巨型描边字标页脚，近黑底 × 酸性柠檬绿深夜数据天文台美学',
  },
  {
    id: 'skytrace-radar',
    title: 'SKYTRACE 实时航班雷达监控台',
    category: 'app',
    tags: ['航班雷达', '暗色控制台', '数据可视化', '荧光薄荷', '实时追踪'],
    colors: ['#070D18', '#35E6B0', '#6EA8FF'],
    rating: 9.2,
    description: '全球航班雷达监控台——终端风控制台三栏联动（8 航班实时列表 + 点阵世界地图 + 航迹详情面板 + 雷达扫描仪）+ 112×52 点阵陆地掩膜世界地图（12 城市航路点 + 6 条大圆航线 + SMIL 飞机巡航）+ 遥测跑马灯 + count-up 数据带 + 三层数据链路技术卡 + 空域负载横条图 + 准点率环形图 + 元数据列表页脚，深海军蓝黑 × 磷光薄荷绿塔台控制室美学',
  },
  {
    id: 'fleurage-flowers',
    title: 'FLEURAGE 周花订阅',
    category: 'landing',
    tags: ['鲜花订阅', '植物美学', '品牌落地页', 'SVG插画', '编辑排版'],
    colors: ['#F7F3EC', '#24422F', '#D97757'],
    rating: 9.2,
    description: '鲜花订阅品牌落地页——巨型全宽衬线字标页头 + 索引式发丝线版式 + 纯 SVG 手绘花束 Hero（7 朵抽象花 feDropShadow 柔影 + 花茎错落）+ CSS-only 无限跑马灯 + count-up 数据条 + 本周花束三卡网格（01-03 补零编号 + hover 上浮轻摆）+ 三档订阅定价（深林绿反白推荐档）+ 花材时历排版表格（色片 + 行 hover 高亮）+ 四步流程时间线 + 编辑体引言 + 原生 FAQ 手风琴（加号旋转成减号）+ 深绿 CTA 带 + 发丝线页脚，奶油纸底 × 植物墨绿花艺品牌美学',
  },
  {
    id: 'yuzhen-atelier',
    title: 'YUZHEN 余真 时装设计师作品集',
    category: 'portfolio',
    tags: ['时装设计师', '作品集', '编辑拼贴', 'SVG服装线稿', '竖排排版'],
    colors: ['#F4F0E8', '#16120E', '#C93A24'],
    rating: 9.4,
    description: '时装设计师作品集——实验编辑拼贴风：巨型拆字字标 Hero（末字母朱砂红 + SVG 服装剪影拼贴 + 放射斜线）+ 反向双轨跑马灯 + 竖排宣言栏（writing-mode 侧栏 + count-up 数据带）+ 三大系列索引大字行（hover 反黑展开详情）+ 8 张有机 blob 裁切 Lookbook 卡（CSS 面料渐变 + 线稿 hover 上浮微旋）+ 01-04 工艺流程编号行（手作工时横条）+ 媒体引言 + 秀场日历表格 + 买手店字体表格 + 描边大字 CTA，骨白 × 墨黑 × 朱砂时装编辑美学',
  },
  {
    id: 'weekend-city-guide',
    title: 'THIS WEEKEND 本周末 城市文化周末指南',
    category: 'content',
    tags: ['城市指南', '活动日程', '报纸排版', '票根卡片', '高亮笔'],
    colors: ['#F4F1E8', '#1B2430', '#F2C53D'],
    rating: 9.4,
    description: '城市周末活动指南——新闻纸周报版式：双语巨型报头 Hero（SVG 票根/唱片/咖啡杯拼贴散布）+ 三日 Tab 切换日程（12 张票根卡：radial-gradient 打孔 + 虚线撕边 + 旋转印章 + hover 上浮微旋）+ 编辑精选大卡（荧光黄高亮句 + 现场手记引言）+ count-up 数据带（横条图 + 环形图）+ CSS Grid 抽象街区地图（hover 显示推荐）+ 吃喝三卡 + 编辑部私藏编号行 + 深色订阅带 + 期号徽章页脚，新闻纸米白 × 墨蓝黑 × 荧光黄周报美学',
  },
  {
    id: 'lull-sleep',
    title: 'LULL 睡眠追踪应用',
    category: 'app',
    tags: ['睡眠追踪', '暗色仪表盘', '星野微光', '声景助眠'],
    colors: ['#0B0E20', '#8B93F7', '#7FD4C1'],
    rating: 9.4,
    description: '夜间睡眠追踪应用——夜航仪表盘：双层星野纹理 + 夜色渐晕 + 月相 chip + 发光 CTA，SVG 评分圆环（stroke-dashoffset 动画 + count-up）+ 四统计卡 + 睡眠阶段条 + hypnogram 阶梯图谱（渐变面积 + 四阶段色带）+ 周趋势条形图（目标虚线）+ 洞察列表 + 声景助眠卡片多选（发光选中态 + 波形条）+ 音量滑杆 + 睡前仪式清单 + 智能唤醒卡 + 设备状态栏，深空夜色 × 月光薰衣草 × 阶段语义色夜航美学',
  },
  {
    id: 'pigment-supply',
    title: 'PIGMENT SUPPLY 艺术家颜料与画材商店',
    category: 'ecommerce',
    tags: ['画材电商', '美术馆编辑风', '颜料色斑', 'Didone 衬线', '时间线'],
    colors: ['#FBF4E6', '#1C2440', '#C4553B'],
    rating: 9.5,
    description: '美术画材电商——美术馆编辑风：mono 顶部信息条 + Didone 巨字 Hero（手写斜体 + 描边字 + 多层 radial-gradient 颜料色斑场 + 滚动视差）+ 分类 pill 筛选带 + 本周主打大卡（颜料管视觉 + PB29/ASTM 规格表 + 加购行）+ 8 款产品网格（色斑缩略图 + 颜料指数 + 画袋计数动画）+ 颜料的故事年份时间线（13/18/19 世纪 + 色卡 chips）+ 三道工序 Didone 数字卡 + 深藏青 Monet 引言带 + 画室来信订阅卡（即时校验）+ 四栏页脚，奶油纸底 × 深藏青 × 颜料五色美术馆美学',
  },
  {
    id: 'greenbar-budget',
    title: 'GREENBAR 记账与预算应用',
    category: 'app',
    tags: ['记账预算', '信封预算法', '账本纸', '数据可视化', '等宽数字'],
    colors: ['#E7EEDD', '#22271F', '#2F6B3E'],
    rating: 9.4,
    description: '个人记账与预算应用——会计绿格账本纸美学：mono 顶部流水条 + 绿格纸 Hero（Fraunces 900 巨字 + CSS 应用卡片 + count-up 统计条）+ 信封预算系统 5 卡（clip-path 信封盖 + 进度条 + 撕齿边）+ 账本视图交易表（装订打孔 + 红页边线 + 绿格斑马行 + 等宽金额 + 双线合计 + 签名行）+ 01-04 发丝分割功能特性 + 数据洞察（12 柱状图 + 双环形图 + 大数字 count-up）+ 三步收据卡时间线 + 深色引言带 + 票券式定价 3 档（撕票边 + 旋转印章）+ 收据式页脚（虚线 TOTAL + CSS 条形码），绿格纸 × 墨绿黑 × 账房绿账本美学',
  },
  {
    id: 'renest-renovation',
    title: 'RENEST 焕新家 旧房改造服务平台',
    category: 'landing',
    tags: ['家装服务', '暖色编辑风', '交互计算器', '对比表'],
    colors: ['#F6F0E4', '#22382B', '#C4593A'],
    rating: 9.3,
    description: '旧房改造一站式服务平台——暖色编辑风（灵感来自 Dwell · Awwwards SOTD）：mono 流水条 + 毛玻璃导航 + 奶油纸 Hero（Fraunces 巨字 + 纯 CSS 房屋剖面插画（三角屋顶/烟囱冒烟/树木）+ 双浮动信息卡）+ 服务矩阵四卡 + Before/After 拖动滑块（clip-path 拖拽对比）+ 深松绿四步流程时间线（虚线连接 + 赭黄编号圆）+ 实时报价计算器（面积/房龄滑块 + chips 实时估价 + 分项拆解）+ 三方对比表（高亮列 + 悬浮徽章）+ 工长团队四卡（渐变色块 + 首字）+ 陶土红 count-up 数据带 + 案例画廊三卡 + 深色业主评价 + FAQ 手风琴 + 预约登记表单 + 巨型渐变字标页脚，奶油纸底 × 深松绿 × 陶土红家居温度美学',
  },
  {
    id: 'city-ears-map',
    title: 'CITY EARS 城市声音地图',
    category: 'creative',
    tags: ['声音地图', '互动体验', '变色Hero', '数据艺术'],
    colors: ['#0D0F0C', '#EDFF4F', '#00C98D'],
    rating: 9.4,
    description: '城市声音田野录音档案——数据艺术体验（灵感来自 Fine Acts · Awwwards SOTD）：ON AIR 状态栏（REC 计时）+ 滚动变色巨型 Hero（描边/实心混排 + 均衡器动画 + SVG 旋转文字徽章）+ 四格数据条 + 交互式声音地图（网格底图 + 河流/道路 + 5 个脉冲热点点击切换详情面板 + CSS 频谱图重排）+ 分类筛选声音档案 9 卡（波形条 + popIn 交错动画）+ 酸黄声音漫步路线（5 停靠点虚线时间线）+ 三章滚动叙事（84 格热力网格 / 声波环脉冲 / SVG 描边曲线绘制）+ 手风琴 FAQ + 录音师卡 + 薄荷绿 Newsletter CTA（同心圆脉冲）+ 描边字标跑马灯页脚，近黑底 × 酸性黄 × 薄荷绿深夜数据天文台美学',
  },
  {
    id: 'paper-trail-stationery',
    title: 'PAPER TRAIL 纸迹 文具与纸品商店',
    category: 'ecommerce',
    tags: ['文具纸品', '横格纸美学', '索引卡', '纸张样品', '编辑排版'],
    colors: ['#F6F2E9', '#17150F', '#2B4C7E'],
    rating: 9.3,
    description: '独立文具与纸品商店——横格纸编辑美学（设计语言来自 Baseline Studio · Awwwards SOTD）：sticky 导航 + 横格纸 Hero（衬线巨字 + 纯 CSS 产品拼贴（笔记本/方格纸/索引卡/铅笔）+ 统计条）+ 纸张样品横条 5 款 swatch（克重/纹理/产地 mono 规格 + hover 展开）+ 索引卡精选产品 6 卡（tab 标签舌 + SKU 编号 + hover 抬升影深）+ 纸的解剖图层分解（封面/内页/线装装订/封底纯 CSS 立体分层）+ 书写工具三件（钢笔/黄铜自动铅笔/墨水纯 CSS 物件）+ 深色工坊故事（count-up 统计 + SVG 环形图）+ 文具月盒订阅（旋转印章 + 表单校验）+ 四栏巨型字标页脚，暖纸白 × 墨黑 × 钢笔蓝文房目录美学',
  },
  {
    id: 'herringbone-tailors',
    title: 'HERRINGBONE 人字纹 手工定制裁缝工坊',
    category: 'portfolio',
    tags: ['定制裁缝', '红线叙事', '面料库', '匠人工坊', '缝线 SVG'],
    colors: ['#0B0A08', '#F2EDE3', '#FF3A26'],
    rating: 9.4,
    description: '手工定制裁缝工坊——一根红线叙事（设计语言来自 Yogi Suria One Thread · Awwwards SOTD）：墨黑 Hero（衬线巨字 + SVG 缝线流动动效 + chalk 纸样粉线装饰）+ 工坊宣言（大号斜体引言 + 三句信条）+ 01–05 定制流程红线时间线（量体/选料/裁剪/试身/成品）+ 面料库 8 款 swatch（纯 CSS 织物纹理 + hover 展开 mono 规格与价格）+ 定制作品集 NO.001–006（客户/场合/面料/工时 metadata）+ 三代传承 count-up + 沿革时间线 + 预约量体表单（品类/日期/面料 + SVG 手绘街区地图）+ 巨型描边字标页脚，墨黑 × 暖米白 × 朱红裁缝红线美学',
  },
]

const categories = [
  { id: 'all', label: '全部', icon: '🎨' },
  { id: 'landing', label: 'SaaS 落地页', icon: '🚀' },
  { id: 'portfolio', label: '作品集 & 机构', icon: '💼' },
  { id: 'app', label: '应用 & 仪表盘', icon: '📊' },
  { id: 'ecommerce', label: '电商', icon: '🛒' },
  { id: 'creative', label: '创意页面', icon: '✨' },
  { id: 'content', label: '内容 & 编辑', icon: '📝' },
  { id: 'industry', label: '行业垂直', icon: '🌍' },
]

const activeCategory = ref('all')
const searchQuery = ref('')

// 过滤逻辑：支持分类 + 搜索
const filteredPages = computed(() => {
  let result = pages
  if (activeCategory.value !== 'all') {
    result = result.filter(p => p.category === activeCategory.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    )
  }
  return result
})

// 分组视图："全部"且无搜索时，按分类分组展示
const groupedPages = computed(() => {
  if (activeCategory.value !== 'all' || searchQuery.value.trim()) return null
  const groups = []
  for (const cat of categories) {
    if (cat.id === 'all') continue
    const catPages = pages.filter(p => p.category === cat.id).sort((a, b) => b.rating - a.rating)
    if (catPages.length > 0) {
      groups.push({ ...cat, pages: catPages })
    }
  }
  return groups
})

function getScoreColor(score) {
  if (score >= 9.5) return '#22c55e'
  if (score >= 9.0) return '#6366f1'
  if (score >= 8.5) return '#f59e0b'
  return '#888'
}
</script>

<div class="gallery-page">
  <!-- SEO Meta -->
content=\"My Design Lib 页面灵感画廊 — 260 个完整页面设计展示，包含 SaaS 落地页、作品集、仪表盘、电商、创意页面、行业模板等。可预览、看源码、学设计。\"
  <meta name="keywords" content="页面模板, 前端设计, SaaS模板, 作品集模板, 仪表盘模板, 电商模板, 404页面, 设计灵感">
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:title" content="🎨 页面灵感画廊 — My Design Lib">
    <meta property="og:description" content="260 个完整页面设计展示，像 Awwwards 一样浏览。SaaS 落地页、作品集、仪表盘等高质量页面模板。">
  <meta property="og:url" content="http://101.37.166.208:11930/pages/">
  <link rel="canonical" href="http://101.37.166.208:11930/pages/">

  <!-- Hero -->
  <div class="gallery-hero">
    <h1>🎨 页面灵感画廊</h1>
    <p>完整的页面设计展示，点击即可预览实时效果，查看源码</p>
    <div class="hero-stats">
      <span>📦 260 个完整页面</span>
      <span>🏷️ 7 个分类</span>
      <span>🔄 每日自动更新</span>
    </div>
  </div>

  <!-- Toolbar: Search + Filter -->
  <div class="gallery-toolbar">
    <div class="search-box">
      <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input
        v-model="searchQuery"
        type="text"
        placeholder="搜索页面名称、描述或标签..."
        class="search-input"
      />
      <button v-if="searchQuery" @click="searchQuery = ''" class="search-clear" title="清除搜索">✕</button>
    </div>
    <div class="gallery-filter">
      <button
        v-for="cat in categories"
        :key="cat.id"
        :class="['filter-btn', { active: activeCategory === cat.id }]"
        @click="activeCategory = cat.id"
      >
        {{ cat.icon }} {{ cat.label }}
      </button>
    </div>
  </div>

  <!-- Search result hint -->
  <div v-if="searchQuery.trim()" class="search-result-hint">
    🔍 找到 <strong>{{ filteredPages.length }}</strong> 个匹配页面
  </div>

  <!-- ===== 分组视图（"全部" + 无搜索） ===== -->
  <template v-if="groupedPages">
    <div v-for="group in groupedPages" :key="group.id" class="gallery-section">
      <div class="section-header">
        <span class="section-icon">{{ group.icon }}</span>
        <span class="section-title">{{ group.label }}</span>
        <span class="section-count">{{ group.pages.length }}</span>
      </div>
      <div class="gallery-grid">
        <a
          v-for="page in group.pages"
          :key="page.id"
          :href="`/pages/${page.id}.html`"
          class="gallery-card"
        >
          <div class="card-preview">
            <iframe
              v-if="iframesReady"
              :src="`/pages/${page.id}/index.html`"
              scrolling="no"
              loading="lazy"
              tabindex="-1"
              sandbox=""
              :title="page.title"
              class="card-iframe"
            ></iframe>
            <div class="card-overlay"></div>
          </div>
          <div class="card-info">
            <div class="card-title-row">
              <h3>{{ page.title }}</h3>
              <span class="card-score" :style="{ color: getScoreColor(page.rating) }">{{ page.rating }}</span>
            </div>
            <p>{{ page.description }}</p>
            <div class="card-tags">
              <span v-for="tag in page.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </template>

  <!-- ===== 扁平视图（分类筛选 / 搜索） ===== -->
  <template v-else>
    <div class="gallery-grid">
      <a
        v-for="page in filteredPages"
        :key="page.id"
        :href="`/pages/${page.id}.html`"
        class="gallery-card"
      >
        <div class="card-preview">
          <iframe
            v-if="iframesReady"
            :src="`/pages/${page.id}/index.html`"
            scrolling="no"
            loading="lazy"
            tabindex="-1"
            sandbox=""
            :title="page.title"
            class="card-iframe"
          ></iframe>
          <div class="card-overlay"></div>
        </div>
        <div class="card-info">
          <div class="card-title-row">
            <h3>{{ page.title }}</h3>
            <span class="card-score" :style="{ color: getScoreColor(page.rating) }">{{ page.rating }}</span>
          </div>
          <p>{{ page.description }}</p>
          <div class="card-tags">
            <span v-for="tag in page.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </a>
    </div>
    <div v-if="filteredPages.length === 0" class="gallery-empty">
      没有找到匹配的页面 😅<br/>
      <button class="reset-btn" @click="searchQuery = ''; activeCategory = 'all'">重置筛选</button>
    </div>
  </template>

  <!-- Footer -->
  <div class="gallery-footer">
    <p>© 2026 My Design Lib — 为 AI 编程助手优化的设计库</p>
    <p>📧 weta_zheng@qq.com &nbsp;|&nbsp; 💬 微信 weta010730</p>
  </div>
</div>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

/* ⚠️ 以下 VitePress 覆盖样式仅在画廊页生效（通过 :has() 限定） */
body:has(.gallery-page) .VPSidebar,
body:has(.gallery-page) .VPDocOutlineDropdown,
body:has(.gallery-page) .VPDocFooter,
body:has(.gallery-page) .VPDocAside,
body:has(.gallery-page) .aside {
  display: none !important;
}

body:has(.gallery-page) .VPContent {
  padding: 0 !important;
  margin: 0 !important;
  max-width: none !important;
  width: 100% !important;
}

body:has(.gallery-page) .VPDoc {
  padding: 0 !important;
  margin: 0 !important;
  max-width: none !important;
  width: 100% !important;
}

body:has(.gallery-page) .VPDoc .container,
body:has(.gallery-page) .VPDoc .content,
body:has(.gallery-page) .VPDoc .content-container,
body:has(.gallery-page) main {
  max-width: none !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
}

/* 页面容器 */
.gallery-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 2rem 2rem;
}

/* Hero */
.gallery-hero {
  text-align: center;
  padding: 5rem 0 2rem;
}
.gallery-hero h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}
.gallery-hero p {
  color: #666;
  font-size: 1.1rem;
}
.hero-stats {
  display: flex;
  gap: 2rem;
  justify-content: center;
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #888;
}

/* ===== Toolbar: Search + Filter ===== */
.gallery-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1.5rem 0;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 480px;
  margin: 0 auto;
  width: 100%;
}
.search-icon {
  position: absolute;
  left: 14px;
  color: #999;
  pointer-events: none;
}
.search-input {
  width: 100%;
  padding: 0.7rem 2.5rem 0.7rem 2.8rem;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 0.95rem;
  color: #333;
  background: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.search-input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}
.search-input::placeholder { color: #aaa; }
.search-clear {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  font-size: 1rem;
  color: #999;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 50%;
  line-height: 1;
}
.search-clear:hover { background: #f3f4f6; color: #333; }

.search-result-hint {
  text-align: center;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

/* Filter */
.gallery-filter {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
}
.filter-btn {
  padding: 0.5rem 1.2rem;
  border: 1px solid #e5e7eb;
  border-radius: 100px;
  background: none;
  cursor: pointer;
  font-size: 0.9rem;
  color: #666;
  transition: all 0.2s;
}
.filter-btn:hover { border-color: #6366f1; color: #6366f1; }
.filter-btn.active { background: #6366f1; border-color: #6366f1; color: #fff; }

/* ===== Section Headers (Grouped View) ===== */
.gallery-section {
  margin-top: 2.5rem;
}
.gallery-section:first-child {
  margin-top: 1rem;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding-bottom: 0.8rem;
  border-bottom: 2px solid #f0f0f0;
  margin-bottom: 1.2rem;
}
.section-icon {
  font-size: 1.3rem;
}
.section-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
}
.section-count {
  font-size: 0.8rem;
  color: #999;
  background: #f3f4f6;
  padding: 2px 10px;
  border-radius: 100px;
}

/* Grid */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}
.gallery-card {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s;
  display: block;
}
.gallery-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  border-color: #6366f1;
}

/* Preview — 真实 iframe 截图 */
.card-preview {
  position: relative;
  aspect-ratio: 16/10;
  overflow: hidden;
  background: #fafafa;
}
.card-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 1440px;
  height: 900px;
  border: 0;
  transform: scale(0.28);
  transform-origin: top left;
  pointer-events: none;
  background: #fff;
}
.card-overlay {
  position: absolute;
  inset: 0;
  background: transparent;
  transition: background 0.25s ease;
  z-index: 2;
}
.gallery-card:hover .card-overlay {
  background: rgba(99, 102, 241, 0.05);
}

/* Info */
.card-info { padding: 1.2rem; background: #fff; }
.card-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.3rem;
}
.card-title-row h3 { font-size: 1.1rem; font-weight: 700; margin: 0; }
.card-score {
  font-size: 1rem;
  font-weight: 800;
  flex-shrink: 0;
  margin-left: 0.5rem;
}
.card-info p { font-size: 0.85rem; color: #666; line-height: 1.5; margin-bottom: 0.8rem; }
.card-tags { display: flex; gap: 0.4rem; flex-wrap: wrap; }
.tag {
  padding: 0.2rem 0.6rem;
  background: #f3f4f6;
  border-radius: 6px;
  font-size: 0.75rem;
  color: #666;
}

/* Empty state */
.gallery-empty {
  text-align: center;
  padding: 4rem 2rem;
  color: #999;
  font-size: 1.1rem;
  line-height: 2;
}
.reset-btn {
  margin-top: 0.5rem;
  padding: 0.5rem 1.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 100px;
  background: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  color: #6366f1;
  transition: all 0.2s;
}
.reset-btn:hover {
  background: #6366f1;
  color: #fff;
  border-color: #6366f1;
}

/* Footer */
.gallery-footer {
  text-align: center;
  padding: 3rem 0 1rem;
  margin-top: 3rem;
  border-top: 1px solid #e5e7eb;
  color: #999;
  font-size: 0.85rem;
  line-height: 1.8;
}

/* Responsive */
@media (max-width: 640px) {
  .gallery-grid { grid-template-columns: 1fr; }
  .gallery-hero h1 { font-size: 1.8rem; }
  .hero-stats { flex-direction: column; gap: 0.5rem; }
  .gallery-filter { gap: 0.35rem; }
  .filter-btn { padding: 0.4rem 0.9rem; font-size: 0.8rem; }
  .section-title { font-size: 1rem; }
}
</style>
