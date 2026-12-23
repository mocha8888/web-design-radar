import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import type { FavoriteMeta, GitHubDataset, NewsDataset, SectionId } from './types'
import { useUserData } from './hooks/useUserData'
import { Header } from './components/Header'
import { BackupModal } from './components/BackupModal'
import { NewsSection } from './sections/NewsSection'
import { FrontierSection } from './sections/FrontierSection'
import { ImmersiveSection } from './sections/ImmersiveSection'
import { ReferencesSection } from './sections/ReferencesSection'
import { DesignLanguageSection } from './sections/DesignLanguageSection'
import { CodeLanguageSection } from './sections/CodeLanguageSection'
import { GitHubSection } from './sections/GitHubSection'
import { PromptLibrarySection } from './sections/PromptLibrarySection'
import { FavoritesSection } from './sections/FavoritesSection'
import { frontierTechItems } from './data/frontierTech'
import { immersiveSites } from './data/immersiveSites'
import { referenceItems } from './data/references'
import { designLanguages } from './data/designLanguages'
import { codeLanguages } from './data/codeLanguages'
import { formatDateTime } from './utils/format'

const EMPTY_NEWS: NewsDataset = {
  isSample: true,
  lastUpdated: new Date().toISOString(),
  sources: {},
  items: [],
}

const EMPTY_GITHUB: GitHubDataset = {
  isSample: true,
  lastUpdated: new Date().toISOString(),
  sources: {},
  items: [],
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('news')
  const [searchQuery, setSearchQuery] = useState('')
  const [backupOpen, setBackupOpen] = useState(false)
  const [newsData, setNewsData] = useState<NewsDataset>(EMPTY_NEWS)
  const [githubData, setGithubData] = useState<GitHubDataset>(EMPTY_GITHUB)
  const [loadingData, setLoadingData] = useState(true)

  const {
    favorites,
    notes,
    prompts,
    theme,
    setTheme,
    isFavorite,
    toggleFavorite,
    getNote,
    setNote,
    addPrompt,
    updatePrompt,
    deletePrompt,
    resetPrompts,
    exportBackup,
    importBackup,
  } = useUserData()

  // Apply dark mode class to <html>
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  // Load JSON datasets generated in public/data/
  useEffect(() => {
    const base = import.meta.env.BASE_URL
    let cancelled = false

    async function load() {
      try {
        const [newsRes, ghRes] = await Promise.all([
          fetch(`${base}data/news.json`),
          fetch(`${base}data/github.json`),
        ])
        if (!cancelled) {
          if (newsRes.ok) {
            setNewsData((await newsRes.json()) as NewsDataset)
          }
          if (ghRes.ok) {
            setGithubData((await ghRes.json()) as GitHubDataset)
          }
        }
      } catch {
        // Keep fallback state if fetch fails
      } finally {
        if (!cancelled) setLoadingData(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const isSampleMode = Boolean(newsData.isSample || githubData.isSample)

  const latestUpdated = useMemo(() => {
    const t1 = new Date(newsData.lastUpdated).getTime() || 0
    const t2 = new Date(githubData.lastUpdated).getTime() || 0
    return t1 >= t2 ? newsData.lastUpdated : githubData.lastUpdated
  }, [newsData.lastUpdated, githubData.lastUpdated])

  const allFavoriteMeta = useMemo<FavoriteMeta[]>(() => {
    return [
      ...newsData.items.map((i) => ({
        id: i.id,
        section: 'news' as const,
        title: i.title,
        subtitle: `${i.source} · ${i.summary}`,
        url: i.url,
        tags: i.tags,
      })),
      ...frontierTechItems.map((i) => ({
        id: i.id,
        section: 'frontier' as const,
        title: i.name,
        subtitle: i.whatIsIt,
        url: i.docsUrl,
        tags: i.tags,
      })),
      ...immersiveSites.map((i) => ({
        id: i.id,
        section: 'immersive' as const,
        title: i.name,
        subtitle: i.effect,
        url: i.url,
        tags: i.tags,
      })),
      ...referenceItems.map((i) => ({
        id: i.id,
        section: 'references' as const,
        title: i.name,
        subtitle: i.description,
        url: i.url,
        tags: i.tags,
      })),
      ...designLanguages.map((i) => ({
        id: i.id,
        section: 'design-language' as const,
        title: `${i.name} · ${i.chineseName}`,
        subtitle: i.summary,
        tags: i.tags,
      })),
      ...codeLanguages.map((i) => ({
        id: i.id,
        section: 'code-language' as const,
        title: `${itemLabel(i.name)} (${i.roleTag})`,
        subtitle: i.whatFor,
        url: i.learnLinks[0]?.url,
        tags: i.tags,
      })),
      ...githubData.items.map((i) => ({
        id: i.id,
        section: 'github' as const,
        title: i.fullName,
        subtitle: i.description,
        url: i.url,
        tags: i.topics,
      })),
      ...prompts.map((i) => ({
        id: i.id,
        section: 'prompts' as const,
        title: i.title,
        subtitle: i.description || i.content,
        tags: i.tags,
      })),
    ]
  }, [newsData.items, githubData.items, prompts])

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        favoritesCount={favorites.length}
        lastUpdated={latestUpdated}
        isSampleMode={isSampleMode}
        onOpenBackup={() => setBackupOpen(true)}
      />

      {isSampleMode && (
        <div className="border-b border-amber-500/30 bg-amber-500/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex items-start sm:items-center gap-2 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0 text-amber-600 dark:text-amber-400" />
            <span>
              <strong>阶段 1 示例数据模式（Sample Data）：</strong>
              当前的 News 与 GitHub 条目为界面布局示例占位；阶段 2 将接入真实 RSS 源、GitHub API 抓取与全量链接核验。
            </span>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-8">
        {loadingData ? (
          <div className="surface-card rounded-xl p-10 text-center text-sm text-[var(--text-muted)]">
            正在加载雷达数据...
          </div>
        ) : (
          <>
            {activeSection === 'news' && (
              <NewsSection
                dataset={newsData}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'frontier' && (
              <FrontierSection
                items={frontierTechItems}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'immersive' && (
              <ImmersiveSection
                items={immersiveSites}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'references' && (
              <ReferencesSection
                items={referenceItems}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'design-language' && (
              <DesignLanguageSection
                items={designLanguages}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'code-language' && (
              <CodeLanguageSection
                items={codeLanguages}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'github' && (
              <GitHubSection
                dataset={githubData}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
              />
            )}
            {activeSection === 'prompts' && (
              <PromptLibrarySection
                prompts={prompts}
                searchQuery={searchQuery}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
                onAddPrompt={addPrompt}
                onUpdatePrompt={updatePrompt}
                onDeletePrompt={deletePrompt}
                onResetPrompts={resetPrompts}
              />
            )}
            {activeSection === 'favorites' && (
              <FavoritesSection
                allItems={allFavoriteMeta}
                favorites={favorites}
                notes={notes}
                searchQuery={searchQuery}
                onToggleFavorite={toggleFavorite}
                getNote={getNote}
                onSaveNote={setNote}
                onJumpSection={handleSelectSection}
              />
            )}
          </>
        )}
      </main>

      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <div>
            Web Design Radar · 个人静态网页设计雷达（无后端 · 无追踪 · 本地存储）
          </div>
          <div className="font-mono text-[11px]">
            数据更新：{formatDateTime(latestUpdated)}
          </div>
        </div>
      </footer>

      <BackupModal
        open={backupOpen}
        onClose={() => setBackupOpen(false)}
        favoritesCount={favorites.length}
        notesCount={Object.keys(notes).length}
        promptsCount={prompts.length}
        onExport={exportBackup}
        onImport={importBackup}
      />
    </div>
  )
}

function itemLabel(name: string) {
  return name
}

export default App
