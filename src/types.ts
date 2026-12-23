export type SectionId =
  | 'news'
  | 'frontier'
  | 'immersive'
  | 'references'
  | 'design-language'
  | 'code-language'
  | 'github'
  | 'prompts'
  | 'favorites'

export interface SourceStatus {
  status: 'ok' | 'fallback' | 'sample'
  count: number
  updatedAt: string
  error?: string
}

export interface NewsItem {
  id: string
  title: string
  source: string
  url: string
  publishedAt: string
  summary: string
  tags: string[]
}

export interface NewsDataset {
  isSample?: boolean
  lastUpdated: string
  sources: Record<string, SourceStatus>
  items: NewsItem[]
}

export interface FrontierTechItem {
  id: string
  name: string
  category: string
  whatIsIt: string
  whenToUse: string
  browserSupport: string
  supportLevel: 'wide' | 'modern' | 'emerging'
  docsUrl: string
  tags: string[]
}

export interface ImmersiveSiteItem {
  id: string
  name: string
  url: string
  effect: string
  likelyTech: string[]
  prompt: string
  tags: string[]
}

export interface ReferenceItem {
  id: string
  name: string
  url: string
  description: string
  bestFor: string
  tags: string[]
}

export type DesignDemoType =
  | 'bento'
  | 'glassmorphism'
  | 'brutalism'
  | 'editorial'
  | 'swiss'
  | 'aurora'

export interface DesignLanguageItem {
  id: string
  name: string
  chineseName: string
  summary: string
  traits: string[]
  demoType: DesignDemoType
  prompt: string
  tags: string[]
}

export interface CodeLanguageItem {
  id: string
  name: string
  roleTag: string
  whatFor: string
  aiCollabTip: string
  learnLinks: { label: string; url: string }[]
  tags: string[]
}

export interface GitHubRepoItem {
  id: string
  fullName: string
  url: string
  description: string
  category: 'web-design' | 'ai-skills'
  stars: number
  updatedAt: string
  license: string
  language: string
  topics: string[]
}

export interface GitHubDataset {
  isSample?: boolean
  lastUpdated: string
  sources: Record<string, SourceStatus>
  items: GitHubRepoItem[]
}

export interface PromptItem {
  id: string
  title: string
  category: string
  description: string
  content: string
  tags: string[]
  isCustom?: boolean
  updatedAt: string
}

export interface UserBackupPayload {
  version: 1
  exportedAt: string
  favorites: string[]
  notes: Record<string, string>
  prompts: PromptItem[]
}

export interface FavoriteMeta {
  id: string
  section: Exclude<SectionId, 'favorites'>
  title: string
  subtitle?: string
  url?: string
  tags: string[]
}
