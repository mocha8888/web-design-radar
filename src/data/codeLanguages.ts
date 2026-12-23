import type { CodeLanguageItem } from '../types'

export const codeLanguages: CodeLanguageItem[] = [
  {
    id: 'code-html',
    name: 'HTML',
    roleTag: '网页骨架与语义',
    whatFor:
      '定义网页的结构和内容意义（标题、导航、文章、按钮、表单）。良好的语义化 HTML 直接决定无障碍访问（Accessibility）与搜索引擎理解。',
    aiCollabTip:
      '和 AI 协作时，可以明确要求「使用语义化标签（header/main/article/nav）与正确的 button/a 区分」，能避免很多交互和键盘焦点问题。',
    learnLinks: [
      { label: 'MDN HTML Guide', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content' },
      { label: 'web.dev Learn HTML', url: 'https://web.dev/learn/html' },
    ],
    tags: ['Structure', 'Semantics', 'Basics'],
  },
  {
    id: 'code-css',
    name: 'CSS',
    roleTag: '视觉表现、排版与动效',
    whatFor:
      '掌控颜色、字体、间距、Grid/Flexbox 布局、响应式适配、深色模式以及原生过渡和滚动动画。现代 CSS 越来越强，很多效果已不再需要 JS。',
    aiCollabTip:
      '懂一些关键概念（Flex/Grid、CSS Variables、clamp 响应式字号、prefers-reduced-motion）就能非常精准地向 AI 描述你想要的排版和细节。',
    learnLinks: [
      { label: 'web.dev Learn CSS', url: 'https://web.dev/learn/css' },
      { label: 'MDN CSS Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
    ],
    tags: ['Styling', 'Layout', 'Animation'],
  },
  {
    id: 'code-js',
    name: 'JavaScript',
    roleTag: '交互逻辑与数据驱动',
    whatFor:
      '负责网页的所有动态行为：点击响应、搜索筛选、读写 localStorage、拉取外部 JSON/API 数据以及驱动 Three.js 等 3D 渲染库。',
    aiCollabTip:
      '作为 AI 辅助创作者，不需要死记语法；重点理解「状态（State）变化 → 界面自动更新」和「异步 fetch 获取数据」这两个核心思路即可。',
    learnLinks: [
      { label: 'javascript.info (Modern JS)', url: 'https://javascript.info/' },
      { label: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
    ],
    tags: ['Logic', 'Interactivity', 'Browser'],
  },
  {
    id: 'code-ts',
    name: 'TypeScript',
    roleTag: '带类型保护的 JavaScript',
    whatFor:
      '在 JavaScript 基础上增加了「数据结构契约（类型）」。项目变大时，它能在代码运行前就标出字段拼错或缺失，极大降低页面白屏风险。',
    aiCollabTip:
      '非常推荐在 AI 编程中使用 TypeScript！清晰的类型定义就像给 AI 的施工图纸，能让 AI 生成的代码更稳、更少出低级 Bug。',
    learnLinks: [
      { label: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
      { label: 'TypeScript in 5 Minutes', url: 'https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html' },
    ],
    tags: ['Types', 'Safety', 'React'],
  },
  {
    id: 'code-glsl',
    name: 'GLSL',
    roleTag: 'GPU 着色器语言（高级视觉）',
    whatFor:
      'OpenGL Shading Language，直接运行在显卡（GPU）上，同时计算屏幕上数百万个像素的颜色与顶点位移，是流体、扭曲、粒子和极光背景背后的秘密。',
    aiCollabTip:
      '不必手写复杂数学公式——先理解 Vertex Shader（顶点变形）和 Fragment Shader（像素上色）的区别，就能让 AI 帮你生成和微调漂亮的 Shader 参数。',
    learnLinks: [
      { label: 'The Book of Shaders', url: 'https://thebookofshaders.com/' },
      { label: 'MDN WebGL & Shaders', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Adding_2D_content_to_a_WebGL_context' },
    ],
    tags: ['Shaders', 'WebGL', 'Graphics'],
  },
]
