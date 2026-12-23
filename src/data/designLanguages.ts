import type { DesignLanguageItem } from '../types'

export const designLanguages: DesignLanguageItem[] = [
  {
    id: 'dl-bento',
    name: 'Bento Grid',
    chineseName: '便当盒网格',
    summary:
      '源自日式便当盒的模块化卡片布局，通过不同跨度（1x1、2x1、1x2）的圆角区块在有限视野内并行呈现多个亮点，扫读效率极高。',
    traits: ['统一的网格间距与圆角半径', '大小错落的视觉焦点主次分明', '单卡承载单一核心指标或微演示'],
    demoType: 'bento',
    prompt:
      '请使用 Tailwind CSS Grid 设计一个响应式 Bento Grid（便当盒）功能展示区：桌面端采用 4 列不规则跨度布局（包含 1 个 2x2 主视觉卡片、2 个 1x1 关键指标卡片、1 个 2x1 横向亮点卡片），统一使用 16px 圆角、柔和 1px 细边框和清晰留白；移动端自动折叠为单列。保持高对比度与克制配色。',
    tags: ['Layout', 'Product', 'Modular'],
  },
  {
    id: 'dl-glassmorphism',
    name: 'Glassmorphism',
    chineseName: '毛玻璃拟态',
    summary:
      '在鲜明或渐变背景之上叠放半透明模糊面板（backdrop-filter: blur），搭配 1px 亮色高光描边，营造轻盈的景深与空气感。',
    traits: ['半透明背景 + 背景高斯模糊', '细微 1px 顶部高光边框模拟玻璃边缘', '需特别保证前景文字对比度清晰可读'],
    demoType: 'glassmorphism',
    prompt:
      '请用 Tailwind CSS 制作一个现代 Glassmorphism（毛玻璃）浮层卡片组件：底层使用柔和的多点径向渐变背景，上层卡片使用 bg-white/15、backdrop-blur-md 和 1px 半透明高光边框；确保文字对比度符合 WCAG AA 标准，并适配深色模式与悬停微亮反馈。',
    tags: ['Surface', 'Depth', 'Modern'],
  },
  {
    id: 'dl-brutalism',
    name: 'Neo-Brutalism',
    chineseName: '新粗野主义',
    summary:
      '抛弃柔和模糊阴影，改用高饱和纯色块、醒目的 2px 黑色粗描边与零模糊硬投影，传达直接、大胆、反套路的独立产品气质。',
    traits: ['2px+ 实心深色边框', '硬边偏移阴影（如 4px 4px 0 #111）', '高饱和撞色配醒目粗体字'],
    demoType: 'brutalism',
    prompt:
      '请用 Tailwind CSS 设计一套 Neo-Brutalism（新粗野主义）风格的个人工具首页卡片：米白背景配明黄与珊瑚红强调块，所有卡片和按钮使用 2px 实黑边框与 4px 4px 0 #111 硬投影；按钮点击时产生 2px 位移按压感，同时保持信息结构清晰、不杂乱。',
    tags: ['Bold', 'Playful', 'Indie'],
  },
  {
    id: 'dl-editorial',
    name: 'Editorial Minimalism',
    chineseName: '编辑部极简风',
    summary:
      '汲取高端印刷杂志与报刊版式，依靠暖纸底色、衬线标题、1px 细分割线与考究留白建立权威感与阅读舒适度。',
    traits: ['暖白纸张底色与高对比墨黑文字', '衬线大标题搭配等宽字体小标签', '1px 细线替代厚重阴影划分区域'],
    demoType: 'editorial',
    prompt:
      '请帮我设计一个 Editorial Minimalism（编辑部极简风）的内容阅读站页面：使用暖米白背景（#FAF9F6）、炭黑文字（#18181B）和克制的单一强调色；顶部采用报刊式报头与等宽字体日期标签，正文采用清晰的网格分栏与 1px 细分割线，避免花哨装饰，重点优化每日快速扫读体验。',
    tags: ['Typography', 'Reading', 'Clean'],
  },
  {
    id: 'dl-swiss',
    name: 'Swiss Grid',
    chineseName: '瑞士国际主义风格',
    summary:
      '强调严格的数学网格、非对称构图、无衬线粗体排版与红黑白经典视觉张力，信息传递极其直接且秩序井然。',
    traits: ['显性网格线与数字序号标注', '强烈字号对比（超大标题 vs 小号元数据）', '克制的红/黑/白功能性色彩系统'],
    demoType: 'swiss',
    prompt:
      '请用 CSS Grid 与 Tailwind CSS 实现一个 Swiss International Style（瑞士国际主义风格）的作品索引页：采用严谨的 12 列网格与可见的 1px 细网格线，左侧为超大号粗体无衬线标题和编号（01、02、03），右侧为整齐对齐的说明与链接列表，整体以黑白为主、仅用正红色点缀关键状态。',
    tags: ['Grid', 'Typography', 'Classic'],
  },
  {
    id: 'dl-aurora',
    name: 'Dark Spatial / Aurora',
    chineseName: '暗色空间与极光 UI',
    summary:
      '以深炭黑为画布，用极克制的环境径向极光与 1px 细腻边框勾勒层级，常见于 AI 工具与开发者产品的现代视觉语言。',
    traits: ['深石墨低眩光底色', '顶部或边缘微弱径向环境光晕', '清晰的数据标签与精细描边卡片'],
    demoType: 'aurora',
    prompt:
      '请用 React + Tailwind CSS 打造一个 Dark Spatial / Aurora（暗色极光空间感）的 AI 工具控制台界面：底色使用 #090B10，卡片采用 #13161F 搭配 1px 半透明边框，顶部加入柔和的蓝紫微光环境晕染；重点确保中文正文清晰不发灰，交互克制且支持减少动态效果。',
    tags: ['Dark UI', 'AI Product', 'Spatial'],
  },
]
