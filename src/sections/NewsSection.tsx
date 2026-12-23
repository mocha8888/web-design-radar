import { useMemo, useState } from 'react'
import { ExternalLink, Rss } from 'lucide-react'
import type { NewsDataset } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { formatShortDate, matchesQuery } from '../utils/format'

interface NewsSectionProps {
  dataset: NewsDataset
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function NewsSection({
  dataset,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: NewsSectionProps) {
  const [activeSource, setActiveSource] = useState<string>('ALL')
  const [activeTag, setActiveTag] = useState<string>('ALL')

  const sources = useMemo(() => Object.keys(dataset.sources), [dataset.sources])

  const allTags = useMemo(() => {
    const set = new Set<string>()
    dataset.items.forEach((item) => item.tags.forEach((t) => set.add(t)))
    return Array.from(set)
  }, [dataset.items])

  const filtered = useMemo(() => {
    return dataset.items.filter((item) => {
      if (activeSource !== 'ALL' && item.source !== activeSource) return false
      if (activeTag !== 'ALL' && !item.tags.includes(activeTag)) return false
      return matchesQuery(searchQuery, [item.title, item.summary, item.source, ...item.tags])
    })
  }, [dataset.items, activeSource, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-news">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-color)] pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
            01 · RSS FEEDS
          </span>
          <h2 id="section-news" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
            前沿资讯 News
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            聚合 Smashing Magazine、CSS-Tricks、Codrops 与 web.dev 的最新文章。
          </p>
        </div>

        {/* Source filter pills with status dot */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveSource('ALL')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              activeSource === 'ALL'
                ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            全部来源 ({dataset.items.length})
          </button>
          {sources.map((src) => {
            const info = dataset.sources[src]
            const active = activeSource === src
            const dotClass =
              info.status === 'ok'
                ? 'bg-emerald-500'
                : info.status === 'fallback'
                  ? 'bg-amber-500'
                  : 'bg-zinc-400'
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveSource(active ? 'ALL' : src)}
                title={
                  info.status === 'fallback'
                    ? '本次抓取失败，已保留上次数据'
                    : info.status === 'sample'
                      ? '阶段 1 示例数据'
                      : '抓取正常'
                }
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-white' : dotClass}`} />
                <span>{src}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mb-5 space-y-3">
        {Object.entries(dataset.sources).some(([, s]) => s.status === 'fallback') && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
            部分 RSS 源本次抓取失败（黄色圆点标记），已自动保留上次成功抓取的旧文章。
          </div>
        )}
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的文章，试试更换搜索关键词或重置筛选标签。
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                    <Rss className="h-3 w-3" />
                    {item.source}
                  </span>
                  <time className="font-mono text-[11px]">{formatShortDate(item.publishedAt)}</time>
                </div>

                <h3 className="mt-2 text-base font-semibold leading-snug">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent-text)] transition-colors inline-flex items-start gap-1.5"
                  >
                    <span>{item.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 mt-1 opacity-60" />
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                  {item.summary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              <CardActions
                itemId={item.id}
                isFavorite={isFavorite(item.id)}
                onToggleFavorite={onToggleFavorite}
                note={getNote(item.id)}
                onSaveNote={onSaveNote}
                extra={
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
                  >
                    <span>阅读原文</span>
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
