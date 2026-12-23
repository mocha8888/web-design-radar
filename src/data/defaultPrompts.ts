import type { PromptItem } from '../types'

export const defaultPrompts: PromptItem[] = [
  {
    id: 'prompt-editorial-page',
    title: '编辑部风格个人展示页生成',
    category: '页面设计',
    description: '快速让 AI 输出干净、高可读性、不廉价的编辑部极简风格页面。',
    content:
      '请用 React + Tailwind CSS 为我设计一个 Editorial（编辑部风格）的页面。要求：\n1. 配色使用暖白底色 (#FAF9F6)、炭黑正文 (#18181B) 和单一克制的强调色，并支持深色模式。\n2. 优先使用 1px 细边框与留白划分结构，不使用廉价的彩色渐变或大面积重阴影。\n3. 动效克制，严格遵循 prefers-reduced-motion。\n4. 优先做好移动端自适应与扫读层级。',
    tags: ['Editorial', 'Tailwind', 'Layout'],
    updatedAt: '2026-12-22',
  },
  {
    id: 'prompt-design-critique',
    title: '让 AI 当资深设计总监做页面走查',
    category: '设计评审',
    description: '把当前页面代码或截图发给 AI，系统性找出排版、留白与交互问题。',
    content:
      '请扮演一位注重细节的网页设计总监，从以下 5 个维度审查我当前的页面：\n1. 视觉层级：3 秒内能否看清最重要的信息？\n2. 留白与对齐：间距是否统一、是否过于拥挤？\n3. 配色与对比度：深浅色模式下文字是否都清晰易读？\n4. 移动端体验：小屏下是否出现换行错位或按钮过小？\n5. 可执行改进：请按优先级列出最值得改的 3 处，并直接给出修改后的 CSS/组件代码。',
    tags: ['Review', 'UX', 'Audit'],
    updatedAt: '2026-12-22',
  },
  {
    id: 'prompt-scroll-story',
    title: '轻量级滚动叙事动效（零卡顿）',
    category: '动效与交互',
    description: '实现丝滑但不花哨的滚动入场和进度联动效果。',
    content:
      '请为当前落地页添加克制的滚动交互效果：\n- 顶部增加一条 2px 细阅读进度条。\n- 卡片首次进入视口时做 12px 轻微上浮与淡入，时长不超过 350ms。\n- 优先使用 CSS Scroll-driven Animations 或轻量 IntersectionObserver，避免引入厚重依赖。\n- 必须检测 prefers-reduced-motion，开启减少动态时直接静态呈现。',
    tags: ['Motion', 'Scroll', 'Performance'],
    updatedAt: '2026-12-22',
  },
  {
    id: 'prompt-bento-refactor',
    title: '把杂乱功能列表重构为 Bento 网格',
    category: '组件重构',
    description: '将平庸的三栏卡片升级为有主次节奏的便当盒网格。',
    content:
      '请把这段功能介绍列表重构成一个现代 Bento Grid 区块：\n- 最核心的 1 个卖点占据 2 列宽度，并加入一个纯 CSS/SVG 的迷你交互示意。\n- 其余卖点以 1x1 紧凑卡片排布，每张卡只保留「小标签 + 一句短标题 + 两行以内说明」。\n- 桌面端 3~4 列，平板 2 列，手机单列，圆角和内边距严格统一。',
    tags: ['Bento', 'Refactor', 'UI'],
    updatedAt: '2026-12-22',
  },
]
