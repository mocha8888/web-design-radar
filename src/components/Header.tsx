import {
  Search,
  Sun,
  Moon,
  Database,
  Bookmark,
  X,
  Clock,
  Radar,
} from 'lucide-react'
import type { SectionId } from '../types'
import { formatDateTime } from '../utils/format'

export const SECTION_TABS: { id: SectionId; label: string; enLabel: string }[] = [
  { id: 'news', label: '前沿资讯', enLabel: 'News' },
  { id: 'frontier', label: '前沿技术', enLabel: 'Frontier Tech' },
  { id: 'immersive', label: '沉浸式网站', enLabel: 'Immersive' },
  { id: 'references', label: '灵感参考', enLabel: 'References' },
  { id: 'design-language', label: '设计语言', enLabel: 'Design' },
  { id: 'code-language', label: '代码语言', enLabel: 'Code' },
  { id: 'github', label: '开源雷达', enLabel: 'GitHub' },
  { id: 'prompts', label: '提示词库', enLabel: 'Prompts' },
]

interface HeaderProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
  searchQuery: string
  onSearchChange: (q: string) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  favoritesCount: number
  lastUpdated: string
  isSampleMode: boolean
  onOpenBackup: () => void
}

export function Header({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
  favoritesCount,
  lastUpdated,
  isSampleMode,
  onOpenBackup,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Masthead Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--text-primary)] text-[var(--bg-page)]">
              <Radar className="h-4 w-4 text-[var(--accent)]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight leading-none">
                  Web Design Radar
                </h1>
                {isSampleMode && (
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                    SAMPLE
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                个人每日网页设计、前沿动效与 AI 创作雷达
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]"
              title="数据最后更新时间"
            >
              <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>最后更新：{formatDateTime(lastUpdated)}</span>
            </div>

            <button
              type="button"
              onClick={onOpenBackup}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              title="导出或导入收藏、笔记与提示词"
            >
              <Database className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">备份 / 导入</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? '切换浅色模式' : '切换深色模式'}
              title={theme === 'dark' ? '切换浅色模式' : '切换深色模式'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Search & Mobile Updated Time Row */}
        <div className="pb-3 flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="搜索当前板块的标题、技术术语、简介或标签..."
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] py-2 pl-9 pr-8 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="清空搜索"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex md:hidden items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Clock className="h-3 w-3 text-[var(--accent)]" />
            <span>最后更新：{formatDateTime(lastUpdated)}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          className="-mb-px flex items-center gap-1 overflow-x-auto no-scrollbar"
          aria-label="主导航"
        >
          {SECTION_TABS.map((tab) => {
            const active = activeSection === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSection(tab.id)}
                className={`shrink-0 border-b-2 px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 hidden lg:inline font-mono text-[10px] text-[var(--text-muted)]">
                  {tab.enLabel}
                </span>
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => onSelectSection('favorites')}
            className={`ml-auto shrink-0 inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              activeSection === 'favorites'
                ? 'border-[var(--accent)] text-[var(--accent-text)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>我的收藏</span>
            <span className="rounded-full bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
              {favoritesCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  )
}
