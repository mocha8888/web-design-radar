import { useMemo, useState } from 'react'
import { ExternalLink, Star, Scale, Calendar } from 'lucide-react'
import type { GitHubDataset } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { formatShortDate, formatStars, matchesQuery } from '../utils/format'

interface GitHubSectionProps {
  dataset: GitHubDataset
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function GitHubSection({
  dataset,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: GitHubSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'web-design' | 'ai-skills'>('ALL')
  const [activeTag, setActiveTag] = useState('ALL')

  const allTags = useMemo(() => {
    const set = new Set<string>()
    dataset.items.forEach((item) => {
      if (item.language) set.add(item.language)
      item.topics.slice(0, 4).forEach((t) => set.add(t))
    })
    return Array.from(set).slice(0, 14)
  }, [dataset.items])

  const filtered = useMemo(() => {
    return dataset.items.filter((item) => {
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false
      if (activeTag !== 'ALL' && item.language !== activeTag && !item.topics.includes(activeTag)) {
        return false
      }
      return matchesQuery(searchQuery, [
        item.fullName,
        item.description,
        item.language,
        item.license,
        ...item.topics,
      ])
    })
  }, [dataset.items, activeCategory, activeTag, searchQuery])

  const webDesignCount = dataset.items.filter((i) => i.category === 'web-design').length
  const aiSkillsCount = dataset.items.filter((i) => i.category === 'ai-skills').length

  return (
    <section aria-labelledby="section-github">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-color)] pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
            07 · GITHUB RADAR
          </span>
          <h2 id="section-github" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
            开源雷达 GitHub
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            通过 GitHub API 追踪热门 Web Design / 创意前端仓库与 AI Agent Skills 项目，展示 Stars、最近更新与开源协议。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'ALL' as const, label: `全部 (${dataset.items.length})` },
            { id: 'web-design' as const, label: `Web Design (${webDesignCount})` },
            { id: 'ai-skills' as const, label: `AI Agent Skills (${aiSkillsCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                  : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5 space-y-3">
        {Object.entries(dataset.sources).some(([, s]) => s.status === 'fallback') && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
            部分 GitHub 分类本次抓取受限，已自动保留上次成功抓取的数据。
          </div>
        )}
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的 GitHub 仓库。
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((repo) => (
            <article key={repo.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                      repo.category === 'ai-skills'
                        ? 'bg-violet-500/12 text-violet-700 dark:text-violet-300'
                        : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    }`}
                  >
                    {repo.category === 'ai-skills' ? 'AI Agent Skills' : 'Web Design'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {formatStars(repo.stars)}
                  </span>
                </div>

                <h3 className="mt-2 font-mono text-base font-bold break-all">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent-text)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{repo.fullName}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.description || '暂无简介'}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Scale className="h-3 w-3" />
                    {repo.license || 'Unknown'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    更新：{formatShortDate(repo.updatedAt)}
                  </span>
                </div>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 5).map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setActiveTag(topic)}
                        className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] cursor-pointer"
                      >
                        #{topic}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <CardActions
                itemId={repo.id}
                isFavorite={isFavorite(repo.id)}
                onToggleFavorite={onToggleFavorite}
                note={getNote(repo.id)}
                onSaveNote={onSaveNote}
                extra={
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
                  >
                    <span>查看仓库</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                }
              />
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
