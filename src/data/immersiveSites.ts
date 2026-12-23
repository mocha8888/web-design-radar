import type { ImmersiveSiteItem } from '../types'

export const immersiveSites: ImmersiveSiteItem[] = [
  {
    id: 'imm-lusion',
    name: 'Lusion',
    url: 'https://lusion.co/',
    effect:
      '标志性的实时 3D 流体与材质变形背景，配合顺滑惯性滚动（Smooth Scroll）与大字号粗体排版，页面切换带有强烈的空间过渡感。',
    likelyTech: ['Three.js', 'WebGL / GLSL', 'Smooth Scroll', 'Custom Transitions'],
    prompt:
      '请帮我用 React + Three.js（或轻量 Canvas 2D Shader）设计一个原创个人作品集首页：背景采用低饱和度磨砂金属质感的可交互流体波纹，鼠标移动时产生克制的引力微扰；前景使用高对比度极简编辑部排版，展示我的个人介绍与 3 个代表项目，并确保支持 prefers-reduced-motion 时静态展示且不影响文字可读性。请使用原创配色和布局，不要复刻任何现有品牌元素。',
    tags: ['3D', 'Shaders', 'Studio'],
  },
  {
    id: 'imm-bruno-simon',
    name: 'Bruno Simon Portfolio',
    url: 'https://bruno-simon.com/',
    effect:
      '将个人作品集做成可驾驶越野车探索的 3D 物理沙盒世界，用户通过键盘控制小车撞击积木、触发作品展台，打破传统网页滚动范式。',
    likelyTech: ['Three.js', 'WebGL', 'Physics Engine', 'Blender 3D Models'],
    prompt:
      '请用 Vite + Three.js 帮我构建一个原创的轻量级 3D 交互式展厅原型：在一个温暖极简的低多边形（Low-Poly）桌面场景中，放置 4 个代表不同章节的几何展品，用户可以用鼠标拖拽旋转视角或点击展品聚焦查看说明卡片；附带左下角视角复位按钮和移动端纯 2D 降级卡片视图。',
    tags: ['3D', 'Interactive', 'Game-like'],
  },
  {
    id: 'imm-active-theory',
    name: 'Active Theory',
    url: 'https://activetheory.net/',
    effect:
      '暗色科幻氛围下的 WebGL 粒子场与扭曲过渡，界面声音、光标反馈与文字微颤动效高度统一，营造强烈的沉浸式叙事感。',
    likelyTech: ['WebGL', 'GLSL Shaders', 'Custom JS Engine', 'Web Audio API'],
    prompt:
      '请用 HTML + Tailwind CSS + 原生 Canvas（或 Three.js）制作一个原创的暗色系数字实验室落地页：深炭黑底色配微妙的星尘粒子视差层，鼠标靠近导航文字时出现柔和的光晕聚焦，章节切换使用淡入与 12px 轻微位移；整体保持克制、易扫读，不添加刺眼闪烁，并自动适配 prefers-reduced-motion。',
    tags: ['WebGL', 'Dark UI', 'Storytelling'],
  },
  {
    id: 'imm-linear',
    name: 'Linear',
    url: 'https://linear.app/',
    effect:
      '精密的暗色空间层次、极细 1px 渐变边框、细腻的光源反射与丝滑滚动叙事，是现代 SaaS 产品视觉工艺与性能平衡的典范。',
    likelyTech: ['React / Next.js', 'CSS Gradients', 'Motion / Scroll Triggers', 'SVG'],
    prompt:
      '请用 React + Tailwind CSS 帮我设计一个原创 SaaS 工具产品的着陆页：采用深石墨背景、微妙的顶部环境径向光晕、1px 半透明细描边卡片和清晰的网格产品功能 Bento 展示区；搭配清晰的中文标题层级、克制的悬停高亮与响应式布局，突出专业感与可信度。',
    tags: ['Product', 'Scroll', 'Dark UI'],
  },
  {
    id: 'imm-stripe',
    name: 'Stripe',
    url: 'https://stripe.com/',
    effect:
      '经典的 WebGL 动态渐变网状背景（Mesh Gradient）结合交互式实时可视化组件（代码卡片、全球连接球体与平滑数字指标）。',
    likelyTech: ['WebGL Mesh Gradient', 'Three.js', 'CSS Grid', 'Micro-interactions'],
    prompt:
      '请用 React + Tailwind CSS + 轻量 Canvas 帮我实现一个原创的现代科技官网首屏（Hero Section）：顶部采用柔和流动的多色 Mesh Gradient 斜切背景，下方自然过渡到纯净白底内容区；右侧放置一个可交互的迷你数据仪表卡片，整体强调清晰的排版层级和极快的首屏加载速度。',
    tags: ['Gradient', 'Interactive', 'Product'],
  },
]
