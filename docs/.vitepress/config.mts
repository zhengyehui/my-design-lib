import { defineConfig } from 'vitepress'

// All component CSS files
const componentCSS = [
  'button', 'badge', 'avatar', 'toggle',
  'input', 'dropdown',
  'card', 'hero', 'navbar', 'footer', 'table', 'tabs', 'accordion', 'breadcrumb',
  'modal', 'alert', 'toast', 'tooltip', 'progress',
  'glassmorphism', 'gradient-border', 'skeleton', '3d-tilt', 'aurora-bg', 'magnetic-btn'
]

// Vite plugin to escape HTML in markdown preview sections
function markdownHtmlEscape() {
  return {
    name: 'markdown-html-escape',
    transform(code, id) {
      if (!id.endsWith('.md')) return null
      // Replace raw HTML demo sections with escaped version wrapped in v-pre
      // This prevents Vue from compiling the HTML as Vue templates
      let result = code
      // Find HTML blocks that are NOT inside ``` code fences
      // and wrap them in <!-- v-pre --> markers
      const lines = result.split('\n')
      let inCodeBlock = false
      let inHtmlBlock = false
      let htmlBlockStart = -1
      const output = []
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        
        if (line.trim().startsWith('```')) {
          inCodeBlock = !inCodeBlock
          output.push(line)
          continue
        }
        
        if (!inCodeBlock && line.match(/^<[a-z]/)) {
          if (!inHtmlBlock) {
            inHtmlBlock = true
            htmlBlockStart = i
            output.push(line)
            continue
          }
        }
        
        if (inHtmlBlock && !line.match(/^\s/) && !line.match(/^<[a-z]/) && !line.match(/^<!--/) && line.trim() !== '') {
          inHtmlBlock = false
        }
        
        output.push(line)
      }
      
      return output.join('\n')
    }
  }
}

export default defineConfig({
  title: 'My Design Lib',
  description: '个人 AI-friendly 前端设计库',
  base: '/',

  head: [
    // SEO 基础 meta
    ['meta', { name: 'description', content: 'My Design Lib — 为 AI 编程助手优化的前端设计库。25 个纯 HTML+CSS 组件，260 个完整页面灵感，Design Tokens，零框架依赖，复制即用。' }],
    ['meta', { name: 'keywords', content: '前端组件库, AI设计库, HTML CSS组件, 页面模板, 设计系统, Design Tokens, 免费组件, SaaS模板' }],
    ['meta', { name: 'author', content: 'My Design Lib' }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }],

    // Open Graph（社交分享）
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'My Design Lib — 你的设计，AI 来加速' }],
    ['meta', { property: 'og:description', content: '为 AI 编程助手优化的前端设计库。25 个组件 + 260 个完整页面，纯 HTML+CSS，零依赖。' }],
    ['meta', { property: 'og:url', content: 'http://101.37.166.208:11930' }],
    ['meta', { property: 'og:site_name', content: 'My Design Lib' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],

    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'My Design Lib — 你的设计，AI 来加速' }],
    ['meta', { name: 'twitter:description', content: '为 AI 编程助手优化的前端设计库。25 个组件 + 260 个完整页面，纯 HTML+CSS，零依赖。' }],

    // Schema.org 结构化数据
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "My Design Lib",
"description": "为 AI 编程助手优化的前端设计库，包含 25 个组件和 260 个完整页面",
      "url": "http://101.37.166.208:11930",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "CNY" },
      "author": { "@type": "Organization", "name": "My Design Lib" },
      "hasPart": [
        { "@type": "SoftwareSourceCode", "name": "Button Component", "programmingLanguage": "CSS" },
        { "@type": "SoftwareSourceCode", "name": "Card Component", "programmingLanguage": "CSS" },
        { "@type": "SoftwareSourceCode", "name": "Modal Component", "programmingLanguage": "CSS" }
      ]
    })],

    // AI 爬虫友好
    ['meta', { name: 'ai-content-type', content: 'design-library' }],
    ['meta', { name: 'ai-description', content: '前端设计库：25个HTML+CSS组件，260个完整页面模板，Design Tokens。可直接复制使用。' }],

    ['link', { rel: 'stylesheet', href: '/tokens/tokens.css' }],
    ...componentCSS.map(name => [
      'link',
      { rel: 'stylesheet', href: `/components/${name}/${name}.css` }
    ])
  ],

  vue: {
    template: {
      compilerOptions: {
        // Tell Vue to treat all elements as native (no validation)
        isNativeTag: () => true,
        // Disable whitespace preservation issues
        whitespace: 'condense'
      }
    }
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '组件', link: '/components/button' },
      { text: '设计变量', link: '/tokens/colors' },
      { text: '布局模式', link: '/patterns/landing' },
      { text: '🎨 页面画廊', link: '/pages/' },
      { text: '🤝 赞助', link: '/sponsor' }
    ],

    sidebar: {
      '/components/': [
        {
          text: '📚 快速开始',
          collapsed: false,
          items: [
            { text: '组件库概览', link: '/components/button' }
          ]
        },
        {
          text: '🎯 核心基础',
          collapsed: false,
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Badge 徽章', link: '/components/badge' },
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Toggle 开关', link: '/components/toggle' }
          ]
        },
        {
          text: '📝 数据输入',
          collapsed: false,
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Dropdown 下拉菜单', link: '/components/dropdown' }
          ]
        },
        {
          text: '📦 容器与布局',
          collapsed: false,
          items: [
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Hero 首屏', link: '/components/hero' },
            { text: 'Navbar 导航栏', link: '/components/navbar' },
            { text: 'Footer 页脚', link: '/components/footer' },
            { text: 'Table 表格', link: '/components/table' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Accordion 折叠面板', link: '/components/accordion' },
            { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' }
          ]
        },
        {
          text: '💬 用户反馈',
          collapsed: false,
          items: [
            { text: 'Modal 对话框', link: '/components/modal' },
            { text: 'Alert 提示', link: '/components/alert' },
            { text: 'Toast 通知', link: '/components/toast' },
            { text: 'Tooltip 工具提示', link: '/components/tooltip' },
            { text: 'Progress 进度条', link: '/components/progress' }
          ]
        },
        {
          text: '✨ 创意与炫彩',
          collapsed: false,
          items: [
            { text: 'Glassmorphism 毛玻璃', link: '/components/glassmorphism' },
            { text: 'Gradient Border 渐变边框', link: '/components/gradient-border' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: '3D Tilt 倾斜卡片', link: '/components/3d-tilt' },
            { text: 'Aurora 极光背景', link: '/components/aurora-bg' },
            { text: 'Magnetic Button 磁性按钮', link: '/components/magnetic-btn' }
          ]
        }
      ],
      '/tokens/': [
        {
          text: '🎨 Design Tokens',
          collapsed: false,
          items: [
            { text: '系统概览', link: '/tokens/colors' },
            { text: 'Colors 颜色系统', link: '/tokens/colors' },
            { text: 'Typography 排版系统', link: '/tokens/typography' },
            { text: 'Spacing 间距系统', link: '/tokens/spacing' }
          ]
        }
      ],
      '/patterns/': [
        {
          text: '🏗️ 布局模式',
          collapsed: false,
          items: [
            { text: 'Landing Page 落地页', link: '/patterns/landing' },
            { text: 'Dashboard 仪表盘', link: '/patterns/dashboard' }
          ]
        }
      ],
      '/pages/': [
        {
          text: '🎨 页面画廊',
          collapsed: false,
          items: [
            { text: '全部页面', link: '/pages/' }
          ]
        },
        {
          text: '🚀 SaaS 落地页',
          collapsed: true,
          items: [
            { text: 'TechConf 科技大会', link: '/pages/conference-landing' },
            { text: '3D 互动落地页', link: '/pages/3d-interactive-landing' },
            { text: 'Ember Kitchen 餐厅', link: '/pages/restaurant-ember' },
            { text: 'NexusAI 智能平台', link: '/pages/ai-saas-landing' },
            { text: 'FlowDesk 极简产品', link: '/pages/product-minimal' },
            { text: 'CloudStack 定价页', link: '/pages/pricing-page' },
            { text: 'NovaPay SaaS', link: '/pages/saas-landing' },
            { text: 'SentinelGuard 安全', link: '/pages/sentinel-guard' },
            { text: 'WeroPay 支付平台', link: '/pages/fintech-payment-landing' },
            { text: 'Luminary 活动策划', link: '/pages/event-studio' },
            { text: 'Meridian Capital 投资机构', link: '/pages/vc-investment-landing' },
            { text: 'Sprout AI 可爱机器人伙伴', link: '/pages/sprout-ai' },
            { text: 'Pulse Board 任务管理', link: '/pages/pulse-board' },
            { text: 'NexusConnect 集成生态', link: '/pages/ecosystem-connect' },
            { text: 'InfraDocs 知识基础设施', link: '/pages/infradocs-platform' },
            { text: 'Interfere 编辑风格 SaaS', link: '/pages/interfere-saas' },
            { text: 'Nominal AI 财务自动化', link: '/pages/nominal-ai' },
            { text: 'SupportFlow AI 客户支持', link: '/pages/supportflow' },
            { text: 'CodeLens AI 代码审查', link: '/pages/codelens-review' },
            { text: 'BuildFlow 无代码构建', link: '/pages/nocode-builder' },
            { text: 'FlowMetrics 渐变网格', link: '/pages/gradient-saas' },
            { text: 'Flame 约会应用', link: '/pages/flame-dating' },
            { text: 'MailCraft 邮件营销', link: '/pages/mailcraft-landing' },
            { text: 'FormFlow 表单构建器', link: '/pages/form-builder' },
            { text: 'Hanami 怀石料理', link: '/pages/hanami-kaiseki' },
            { text: 'Zen Flow 瑜伽工作室', link: '/pages/zen-flow-yoga' },
            { text: 'ShipForge 云部署平台', link: '/pages/shipforge' },
            { text: 'KAZE 日本清酒酿造所', link: '/pages/kaze-sake-brewery' },
            { text: 'AUREN 硬件科技产品', link: '/pages/augen-tech-landing' },
            { text: 'Harbor 保险科技', link: '/pages/harbor-insurance' },
            { text: 'LinguaLink 全球本地化平台', link: '/pages/lingua-localization' },
            { text: 'SparkFund 创意众筹平台', link: '/pages/sparkfund-crowdfunding' },
            { text: 'MARCEL 高定美发沙龙', link: '/pages/marcel-hair-studio' },
            { text: 'ENCORE 演出票务平台', link: '/pages/encore-tickets' },
            { text: 'Blackwood & Finch 律师事务所', link: '/pages/blackwood-finch' },
            { text: 'FLEURAGE 周花订阅', link: '/pages/fleurage-flowers' },
            { text: 'RENEST 焕新家 旧房改造', link: '/pages/renest-renovation' }
          ]
        },
        {
          text: '💼 作品集 & 机构',
          collapsed: true,
          items: [
            { text: 'Arclight 品牌重塑', link: '/pages/case-study' },
            { text: '创意作品集', link: '/pages/portfolio' },
            { text: 'VOID 创意工作室', link: '/pages/studio-creative' },
            { text: 'Atelier Noir 建筑设计', link: '/pages/architecture-studio' },
            { text: 'Studio Creative 设计机构', link: '/pages/agency-portfolio' },
            { text: 'Atelier Lumière 摄影', link: '/pages/photography-portfolio' },
            { text: 'Studio Prism 创意总监', link: '/pages/split-panel-portfolio' },
            { text: 'Galerie Noir 艺术画廊', link: '/pages/art-gallery' },
            { text: 'DevForge 开发者作品集', link: '/pages/dev-portfolio' },
            { text: 'Lena Voss 电影人作品集', link: '/pages/freelance-portfolio' },
            { text: 'MONO&CO 品牌设计工作室', link: '/pages/atelier-brand' },
            { text: 'INDEX Studio 极简主义事务所', link: '/pages/brutalist-agency' },
            { text: 'Forma Studio 动态设计工作室', link: '/pages/forma-studio' },
            { text: 'Kinetic Visions 水平滚动', link: '/pages/h-scroll-portfolio' },
            { text: 'Displace OS 桌面风格', link: '/pages/displace-os' },
            { text: 'Obsidian Editorial 编辑设计', link: '/pages/obsidian-editorial' },
            { text: 'Mono Grid 编辑风作品集', link: '/pages/mono-grid' },
            { text: 'Kai Nakamura 创意技术专家', link: '/pages/code-artist' },
            { text: 'Léa Moreau 插画师作品集', link: '/pages/illustrator-lookbook' },
            { text: 'Terminal Dev Portfolio', link: '/pages/terminal-dev-portfolio' },
            { text: 'Elara Chen 极简设计师', link: '/pages/minimal-designer-bio' },
            { text: 'Kai Studio Bento Grid 作品集', link: '/pages/bento-portfolio' },
            { text: 'ATELIER RÉSONANCE 策略传播', link: '/pages/atelier-resonance' },
            { text: 'Ink Ritual 纹身工作室', link: '/pages/ink-ritual' },
            { text: 'KAEL 音乐艺术家作品集', link: '/pages/music-artist-portfolio' },
            { text: 'Maren Vogt 产品设计师', link: '/pages/product-designer-portfolio' },
            { text: 'Vertex Studio 3D 艺术家', link: '/pages/vertex-3d-portfolio' },
            { text: 'Verba 作家 & 文案作品集', link: '/pages/writer-portfolio' },
            { text: 'TERRA 窑火 陶艺工作室', link: '/pages/terra-ceramics' },
            { text: 'KAIROS 舞蹈编导作品集', link: '/pages/kairos-dance' },
            { text: 'ALTITUDE 山岳探险家作品集', link: '/pages/altitude-expedition' },
            { text: 'FEU 主厨火焰料理作品集', link: '/pages/chef-portfolio' },
            { text: 'DATUM 数据叙事作品集', link: '/pages/datum-dataviz' },
            { text: 'MATEO SILVA 足球运动员官网', link: '/pages/athlete-portfolio' },
            { text: 'HEARTWOOD 精工木作', link: '/pages/heartwood-joinery' },
            { text: 'YUZHEN 余真 时装设计师作品集', link: '/pages/yuzhen-atelier' },
            { text: 'HERRINGBONE 人字纹裁缝工坊', link: '/pages/herringbone-tailors' }
          ]
        },
        {
          text: '📊 应用 & 仪表盘',
          collapsed: true,
          items: [
            { text: '数据分析仪表盘', link: '/pages/analytics-dashboard' },
            { text: 'SkyPulse 天气仪表盘', link: '/pages/weather-dashboard' },
            { text: 'NeoBank 数字银行', link: '/pages/fintech-app' },
            { text: 'AuthKit 现代认证页', link: '/pages/auth-modern' },
            { text: 'VitalFit 健身追踪', link: '/pages/fitness-app' },
            { text: 'NimbusDrive 云存储', link: '/pages/cloud-storage-app' },
            { text: 'TaskPilot 项目管理', link: '/pages/project-management' },
            { text: 'Nexus 数据仪表盘', link: '/pages/dashboard-dark' },
            { text: 'Courier 暗色邮件客户端', link: '/pages/courier-app' },
            { text: 'Chronos 日历事件规划器', link: '/pages/calendar-app' },
            { text: 'Pulse SaaS 引导向导', link: '/pages/saas-onboarding' },
            { text: 'CodeScope AI 代码监控', link: '/pages/code-monitor' },
            { text: 'NexusChat 团队通讯', link: '/pages/chat-app' },
            { text: 'Pipeline CRM 客户管理', link: '/pages/crm-dashboard' },
            { text: 'ZenMind 冥想正念应用', link: '/pages/meditation-app' },
            { text: 'Ticky 时间追踪仪表盘', link: '/pages/time-tracker' },
            { text: 'ZenFlow 番茄钟计时器', link: '/pages/focus-timer' },
            { text: 'Meridian 证券交易终端', link: '/pages/trading-terminal' },
            { text: 'NexaHome 智能家居仪表盘', link: '/pages/smart-home-dashboard' },
            { text: 'Nebula Canvas 协作白板', link: '/pages/nebula-canvas' },
            { text: 'Forkful 美食食谱应用', link: '/pages/forkful-recipes' },
            { text: 'Neuron AI 工作台仪表盘', link: '/pages/ai-workspace' },
            { text: 'APIForge API 控制台', link: '/pages/api-forge' },
            { text: 'MindWell 心理健康追踪', link: '/pages/mindwell-tracker' },
            { text: 'Momentum 习惯追踪应用', link: '/pages/momentum-habit' },
            { text: 'CipherVault 密码管理器', link: '/pages/vault-app' },
            { text: 'Mosaic 数字资产管理', link: '/pages/mosaic-assets' },
            { text: 'CineVault 电影流媒体', link: '/pages/cinevault' },
            { text: 'BillFlow 智能发票平台', link: '/pages/invoice-platform' },
            { text: 'APERTURE 专业修图工作台', link: '/pages/aperture-editor' },
            { text: 'Orbit Meet 视频会议', link: '/pages/orbit-meet' },
            { text: 'ASTRAL 星空观测台', link: '/pages/astral-observatory' },
            { text: 'MEDIKA 数字药房', link: '/pages/medika-pharmacy' },
            { text: 'MetroPulse 城市出行', link: '/pages/metro-pulse' },
            { text: 'OPSDECK 仓储运营中枢', link: '/pages/opsdeck' },
            { text: 'SKYTRACE 航班雷达', link: '/pages/skytrace-radar' },
            { text: 'LULL 睡眠追踪应用', link: '/pages/lull-sleep' },
            { text: 'GREENBAR 记账与预算应用', link: '/pages/greenbar-budget' }
          ]
        },
        {
          text: '🛒 电商',
          collapsed: true,
          items: [
            { text: 'KŌDA 运动潮牌商城', link: '/pages/streetwear-store' },
            { text: 'Lumina Pro 产品详情', link: '/pages/product-detail-premium' },
            { text: 'Bloom 生活方式电商', link: '/pages/product-showcase' },
            { text: 'ShopFlow 结账页', link: '/pages/checkout' },
            { text: 'Terroir Coffee 精品咖啡', link: '/pages/coffee-subscription' },
            { text: 'Maison Lumière 奢华香薰', link: '/pages/luxury-candle' },
            { text: 'Cuvée Noir 葡萄酒电商', link: '/pages/wine-ecommerce' },
            { text: 'AURA Beauty 美妆电商', link: '/pages/beauty-skincare' },
            { text: 'Fizz & Folk 气泡饮品', link: '/pages/beverage-brand' },
            { text: 'LUMIÈRE 奢华珠宝', link: '/pages/jewelry-luxe' },
            { text: 'GridWork 设计素材商城', link: '/pages/design-marketplace' },
            { text: 'Groove Vault 黑胶唱片', link: '/pages/vinyl-record-store' },
            { text: 'Terrain 户外探险装备', link: '/pages/terrain-outdoor' },
            { text: 'PETLUXE 奢华宠物家居', link: '/pages/pet-luxe' },
            { text: 'NOIR Parfum 奢华香水', link: '/pages/parfum-noir' },
            { text: 'Greenhouse 室内植物商店', link: '/pages/plant-shop' },
            { text: 'Meridian Horology 瑞士腕表', link: '/pages/meridian-horology' },
            { text: 'Wabi Ceramics 日式陶艺', link: '/pages/wabi-ceramics' },
            { text: 'ATELIER NOIR 极简时装', link: '/pages/brutalist-fashion' },
            { text: 'Stride Lab 运动鞋商城', link: '/pages/stride-lab' },
            { text: 'BÉCANE 骑行时装', link: '/pages/cycling-couture' },
            { text: 'Soléil 奢华度假时装', link: '/pages/soleil-swim' },
            { text: 'KAZE 日本威士忌电商', link: '/pages/kaze-whisky' },
            { text: 'SILO 极简工业产品页', link: '/pages/silo-minimal' },
            { text: 'Chado 日式茶道电商', link: '/pages/tea-ceremony' },
            { text: 'BookHaven 精品读书俱乐部', link: '/pages/book-club' },
            { text: 'Cacao & Co 手工巧克力', link: '/pages/cacao-co' },
            { text: 'Maison Boulangerie 法式面包店', link: '/pages/maison-boulangerie' },
            { text: 'VISTA 视光眼镜工坊', link: '/pages/vista-eyewear' },
            { text: 'Petit Lune 有机母婴精品', link: '/pages/petit-lune-baby' },
            { text: 'NORDHAUS 北欧设计家具商城', link: '/pages/nordhaus-furniture' },
            { text: 'HARMONIA 手工乐器工坊', link: '/pages/harmonia-instruments' },
            { text: 'VOLTA 精品数码商店', link: '/pages/volta-electronics' },
            { text: 'HALLOWAY 当代艺术拍卖行', link: '/pages/halloway-auctions' },
            { text: 'Harvest Market 都市生鲜超市', link: '/pages/harvest-market' },
            { text: 'Playform 设计积木玩具商店', link: '/pages/playform-toys' },
            { text: 'PIGMENT SUPPLY 画材商店', link: '/pages/pigment-supply' },
            { text: 'PAPER TRAIL 纸迹文具纸品', link: '/pages/paper-trail-stationery' }
          ]
        },
        {
          text: '✨ 创意页面',
          collapsed: true,
          items: [
            { text: 'MuseFlow AI 音乐创作', link: '/pages/ai-music-studio' },
            { text: 'NexusForge 游戏工作室', link: '/pages/game-studio' },
            { text: 'WaveSync 音乐播放器', link: '/pages/music-player' },
            { text: 'SoundWave 播客频道', link: '/pages/podcast-show' },
            { text: '太空主题 404', link: '/pages/404-creative' },
            { text: 'Pulse 上线预告', link: '/pages/coming-soon' },
            { text: 'Mono 字体铸造厂', link: '/pages/type-foundry' },
            { text: 'Canvas 创意编码工作室', link: '/pages/canvas-generative-art' },
            { text: 'Kinetic 动态设计工作室', link: '/pages/motion-studio' },
            { text: 'Lux Audio 音效工作室', link: '/pages/lux-audio-studio' },
            { text: 'Sonora Sound 音效工作室', link: '/pages/sound-studio' },
            { text: 'FRAME 黑色电影数字体验', link: '/pages/cinema-noir' },
            { text: 'ECLAT 音乐节', link: '/pages/music-festival' },
            { text: 'LUMEN Awards 数字设计大奖', link: '/pages/lumen-awards' },
            { text: 'TYPE 排版宣言', link: '/pages/typo-manifesto' },
            { text: 'ReelCraft AI 视频创作', link: '/pages/reelcraft-ai' },
            { text: 'Lunar 21 沉浸太空体验', link: '/pages/lunar-21' },
            { text: 'Luminous Boundaries 虚拟展览', link: '/pages/virtual-exhibition' },
            { text: 'Lumière 策展电影放映', link: '/pages/film-screening' },
            { text: 'Lumina AI 艺术创作', link: '/pages/ai-art-studio' },
            { text: 'ESSENCE 高端香水品牌', link: '/pages/fragrance-atelier' },
            { text: 'Drift 沉浸式诗歌体验', link: '/pages/drift-poetry' },
            { text: 'NeonVault VR 游戏中心', link: '/pages/neon-arcade' },
            { text: 'Flux AI 创意设计平台', link: '/pages/design-tool-saas' },
            { text: 'File Accordion 文件档案馆', link: '/pages/file-accordion' },
            { text: 'LUMINA 数字艺术展览', link: '/pages/nexus-gallery' },
            { text: 'Instrumenta 字体展示', link: '/pages/type-specimen' },
            { text: 'Pulse VR 沉浸式体验', link: '/pages/pulse-vr' },
            { text: 'SynthWave AI 音乐制作', link: '/pages/synthwave-daw' },
            { text: 'CELESTE 星象馆', link: '/pages/celeste-zodiac' },
            { text: 'Orphée 歌剧院演出季', link: '/pages/opera-season' },
            { text: 'INKWAVE 漫画出版平台', link: '/pages/inkwave-manga' },
            { text: 'Enigma Chamber 密室逃脱', link: '/pages/enigma-chamber' },
            { text: 'VIBE CHECK 设计人格测评', link: '/pages/taste-quiz' },
            { text: 'NIGHT SIGNAL 夜航电台', link: '/pages/night-signal-fm' },
            { text: 'CINEFIELD 星图选片器', link: '/pages/cinefield' },
            { text: 'CITY EARS 城市声音地图', link: '/pages/city-ears-map' }
          ]
        },
        {
          text: '📝 内容 & 编辑',
          collapsed: true,
          items: [
            { text: 'InkWell 长文阅读', link: '/pages/inkwell-editorial' },
            { text: 'DevDocs 文档门户', link: '/pages/docs-portal' },
            { text: 'DevChronicle 技术博客', link: '/pages/tech-blog' },
            { text: 'Mono Journal 杂志', link: '/pages/magazine-editorial' },
            { text: 'FlowSync 更新日志', link: '/pages/saas-changelog' },
            { text: 'The Signal 订阅页', link: '/pages/newsletter-landing' },
            { text: 'Pulse 帮助中心', link: '/pages/help-center' },
            { text: 'NexusBase 知识库', link: '/pages/knowledge-base' },
            { text: 'CaseFlow 客户故事集', link: '/pages/customer-stories' },
            { text: 'TasteNote 美食食谱', link: '/pages/recipe-blog' },
            { text: 'DesignMint 设计资源目录', link: '/pages/design-resources' },
            { text: 'PulseWire 数字新闻杂志', link: '/pages/pulsewire-digest' },
            { text: 'ShipLog 开发者更新日志', link: '/pages/ship-log' },
            { text: 'PodWave 播客网络', link: '/pages/podcast-hub' },
            { text: 'StreamVault 沉浸式流媒体', link: '/pages/streamvault' },
            { text: 'Spectrum 设计系统文档', link: '/pages/design-system-docs' },
            { text: 'Schemas 学术期刊索引', link: '/pages/schemas-journal' },
            { text: 'Nexicon 设计术语参考', link: '/pages/design-glossary' },
            { text: 'Meridian Labs 媒体资料包', link: '/pages/media-kit' },
            { text: 'Community Hub 社区论坛', link: '/pages/community-hub' },
            { text: 'Maison Journal 生活杂志', link: '/pages/maison-journal' },
            { text: 'AI×Design Journal 数字编辑杂志', link: '/pages/ai-design-journal' },
            { text: 'Pulse 公开产品路线图', link: '/pages/product-roadmap' },
            { text: 'Arcline API 参考文档', link: '/pages/api-reference' },
            { text: 'StackCompare 产品对比页', link: '/pages/compare-platform' },
            { text: 'Meridian 年度可持续发展报告', link: '/pages/annual-report' },
            { text: 'StatusPulse 服务状态页', link: '/pages/status-page' },
            { text: 'Aegis Trust Center 安全合规中心', link: '/pages/trust-center' },
            { text: 'DIALOGUE 对话录 人物访谈', link: '/pages/dialogue-interviews' },
            { text: 'Lumen Research 年度白皮书', link: '/pages/research-lab-whitepaper' },
            { text: '北光纪行 摄影田野日志', link: '/pages/northlight-journal' },
            { text: 'THE SEASON 赛季数据年鉴', link: '/pages/season-almanac' },
            { text: 'AVIFAUNA 鸟类野外图鉴', link: '/pages/avifauna-guide' },
            { text: 'Elmsworth 城市图书馆', link: '/pages/elmsworth-library' },
            { text: 'MARGINALIA PRESS 独立出版社', link: '/pages/marginalia-press' },
            { text: 'THIS WEEKEND 本周末城市周末指南', link: '/pages/weekend-city-guide' }
          ]
        },
        {
          text: '🌍 行业垂直',
          collapsed: true,
          items: [
            { text: 'Luxe Estates 奢华房产', link: '/pages/real-estate-luxury' },
            { text: 'Voyager 旅行预订', link: '/pages/travel-booking' },
            { text: 'Lóvi Care AI 健康', link: '/pages/health-ai' },
            { text: 'NovaChain Web3 DeFi', link: '/pages/crypto-web3' },
            { text: 'Maison Élégance 时尚', link: '/pages/fashion-brand' },
            { text: 'LearnHub 在线学习', link: '/pages/edu-platform' },
            { text: 'TalentFlow 招聘平台', link: '/pages/job-board' },
            { text: 'Hope Forward 公益教育', link: '/pages/nonprofit-impact' },
            { text: 'Voltara Electric 电动汽车', link: '/pages/voltara-ev' },
            { text: 'FleetPulse 物流运输', link: '/pages/logistics-hero' },
            { text: 'Aurelio Resort 奢华酒店', link: '/pages/luxury-hotel' },
            { text: 'Cosmos Express 太空旅行', link: '/pages/space-tourism' },
            { text: 'Luum Workspace 共享办公', link: '/pages/coworking-space' },
            { text: 'Lex & Partners 现代律所', link: '/pages/lex-partners' },
            { text: 'FeastFlow 精选美食配送', link: '/pages/feastflow-delivery' },
            { text: 'Apex Motors 奢华超跑', link: '/pages/apex-motors' },
            { text: 'House of Honey 室内设计', link: '/pages/house-of-honey' },
            { text: 'Solace 水疗养生度假村', link: '/pages/solace-spa' },
            { text: 'Solaire 清洁能源公司', link: '/pages/solar-energy' },
            { text: 'Heart Aerospace 电动航空', link: '/pages/heart-aerospace' },
            { text: 'Nocturn 鸡尾酒吧', link: '/pages/cocktail-bar' },
            { text: 'Paws & Hope 宠物领养', link: '/pages/paws-shelter' },
            { text: 'Fleurette 花艺设计工作室', link: '/pages/fleurette-atelier' },
            { text: 'Whiskers & Brew 猫咪咖啡馆', link: '/pages/cat-cafe' },
            { text: 'VELO Studio 室内骑行工作室', link: '/pages/velo-studio' },
            { text: 'Lumina Dental 现代牙科诊所', link: '/pages/lumina-dental' },
            { text: 'Ocean Autonomy 海洋自主机器人', link: '/pages/ocean-autonomy' },
            { text: 'Pawlished 宠物美容沙龙', link: '/pages/pawlished-grooming' },
            { text: 'Willow Veterinary 动物医院', link: '/pages/willow-vet' },
            { text: 'Verdant 城市垂直农场', link: '/pages/verdant-farms' },
            { text: 'Verrière 婚礼庄园', link: '/pages/wedding-estate' },
            { text: 'Blue Reef 蓝湾海洋馆', link: '/pages/blue-reef-aquarium' },
            { text: 'MINILAB 儿童科学探索馆', link: '/pages/minilab-science' },
            { text: 'DRIVEHAUS 精品租车', link: '/pages/drivehaus-rental' },
            { text: 'Nova Mobile 运营商套餐', link: '/pages/nova-mobile' },
            { text: 'Cirrus Airways 精品航司预订', link: '/pages/cirrus-airways' },
            { text: 'Ironside FC 足球俱乐部', link: '/pages/ironside-fc' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zhengyehui/my-design-lib' }
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: '纯 HTML + CSS，零框架依赖，AI 友好',
      copyright: '联系方式：📧 weta_zheng@qq.com &nbsp;|&nbsp; 💬 微信 weta010730 &nbsp;|&nbsp; GitHub @zhengyehui'
    }
  }
})
