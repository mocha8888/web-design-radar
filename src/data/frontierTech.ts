import type { FrontierTechItem } from '../types'

export const frontierTechItems: FrontierTechItem[] = [
  {
    id: 'ft-webgpu',
    name: 'WebGPU',
    category: '3D & Graphics',
    whatIsIt:
      '新一代浏览器底层图形与 GPU 计算 API，用来接替老旧的 WebGL，能够更高效地驱动复杂 3D 场景、粒子特效和浏览器端 AI 推理。',
    whenToUse:
      '当你需要高帧率大规模粒子、实时流体/光线追踪视觉，或在网页端直接运行计算着色器（Compute Shaders）时使用；常规展示页通常仍需准备降级方案。',
    browserSupport: 'Chrome / Edge 已支持；Safari / Firefox 持续推进中（建议检测 navigator.gpu 降级）',
    supportLevel: 'emerging',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API',
    tags: ['3D', 'GPU', 'Shaders'],
  },
  {
    id: 'ft-threejs',
    name: 'Three.js',
    category: '3D & Graphics',
    whatIsIt:
      '最成熟的 JavaScript 3D 引擎，把晦涩的 WebGL / WebGPU 封装成直观的场景（Scene）、相机（Camera）、灯光（Light）与材质（Material）。',
    whenToUse:
      '制作 3D 产品展示、交互式作品集、创意着陆页背景或 WebGL 视觉实验时首选。搭配 React 可用 React Three Fiber。',
    browserSupport: '所有主流桌面与移动浏览器广泛支持（基于 WebGL，并逐步支持 WebGPU）',
    supportLevel: 'wide',
    docsUrl: 'https://threejs.org/docs/',
    tags: ['3D', 'WebGL', 'Creative Dev'],
  },
  {
    id: 'ft-gsap',
    name: 'GSAP (GreenSock)',
    category: 'Motion & Scroll',
    whatIsIt:
      '业界最常用的专业级网页动效库，提供精准的时间轴控制（Timeline）以及强大的 ScrollTrigger 滚动触发插件。',
    whenToUse:
      '需要编排多元素连续入场、固定视口的分幕式滚动叙事（Scrollytelling）、丝滑文字拆分动画时，用 GSAP 最稳定省心。',
    browserSupport: '全主流浏览器稳定支持，跨端表现一致性极高',
    supportLevel: 'wide',
    docsUrl: 'https://gsap.com/docs/v3/',
    tags: ['Animation', 'Scroll', 'Motion'],
  },
  {
    id: 'ft-view-transitions',
    name: 'View Transitions API',
    category: 'Native Web API',
    whatIsIt:
      '浏览器原生支持的视图过渡 API，可以像原生 App 一样，让页面切换或列表到详情页的卡片自然变形衔接，无需厚重动画库。',
    whenToUse:
      '作品集卡片放大进入详情、标签页丝滑切换、深浅色主题过渡或筛选列表重排时使用，代码量极小。',
    browserSupport: 'Chrome / Edge / Safari 18+ 已支持；不支持的浏览器会优雅降级为直接切换',
    supportLevel: 'modern',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
    tags: ['Native API', 'Transitions', 'UX'],
  },
  {
    id: 'ft-scroll-driven',
    name: 'CSS Scroll-driven Animations',
    category: 'CSS Native',
    whatIsIt:
      '纯 CSS 实现的滚动驱动动画，通过 animation-timeline: scroll() / view() 让元素随页面滚动进度直接变化，全程运行在合成线程。',
    whenToUse:
      '阅读进度条、元素滚入视口淡入上浮、视差缩放等轻量动效，希望零 JavaScript 负担并保持 60fps 丝滑体验时优先考虑。',
    browserSupport: 'Chrome / Edge 已支持；Safari / Firefox 逐步落地中（可用 @supports 渐进增强）',
    supportLevel: 'emerging',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations',
    tags: ['CSS', 'Scroll', 'Performance'],
  },
  {
    id: 'ft-anchor-positioning',
    name: 'CSS Anchor Positioning',
    category: 'CSS Native',
    whatIsIt:
      '让浮层、Tooltip、下拉菜单纯用 CSS 锚定到触发按钮附近，并自动在靠近屏幕边缘时翻转位置，不再必须依赖复杂的 JS 定位计算。',
    whenToUse:
      '制作气泡提示、快捷操作菜单、图片热点标注或交互式注释卡片时使用。',
    browserSupport: 'Chrome / Edge 已支持，其他浏览器推进中',
    supportLevel: 'emerging',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning',
    tags: ['CSS', 'Layout', 'UI'],
  },
  {
    id: 'ft-container-queries',
    name: 'CSS Container Queries',
    category: 'CSS Native',
    whatIsIt:
      '允许组件根据「父容器宽度」而非整个屏幕宽度来改变排版，真正实现组件级自适应设计。',
    whenToUse:
      '设计 Bento 网格、可复用的文章卡片或侧边栏小部件，同一个组件在宽区横向排布、在窄区自动纵向堆叠。',
    browserSupport: 'Baseline 广泛支持（Chrome / Safari / Firefox / Edge 全覆盖）',
    supportLevel: 'wide',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
    tags: ['CSS', 'Responsive', 'Layout'],
  },
]
