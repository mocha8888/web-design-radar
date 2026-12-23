import { useMemo, useState } from 'react'
import { ExternalLink, Globe } from 'lucide-react'
import type { FrontierTechItem } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { matchesQuery } from '../utils/format'

interface FrontierSectionProps {
  items: FrontierTechItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

const SUPPORT_BADGE: Record<FrontierTechItem['supportLevel'], { label: string; cls: string }> = {
  wide: {
    label: '广泛支持',
    cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
  modern: {
    label: '主流新版支持',
    cls: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  emerging: {
    label: '前沿推进中',
    cls: 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/25',
  },
}

export function FrontierSection({
  items,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: FrontierSectionProps) {
  const [activeTag, setActiveTag] = useState('ALL')

  const allTags = useMemo(() => {
    const set = new Set<string>()
    items.forEach((i) => i.tags.forEach((t) => set.add(t)))
    return Array.from(set)
  }, [items])

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (activeTag !== 'ALL' && !item.tags.includes(activeTag)) return false
      return matchesQuery(searchQuery, [
        item.name,
        item.category,
        item.whatIsIt,
        item.whenToUse,
        item.browserSupport,
        ...item.tags,
      ])
    })
  }, [items, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-frontier">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          02 · FRONTIER TECH
        </span>
        <h2 id="section-frontier" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
          前沿技术图谱 Frontier Tech
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          快速了解核心 Web 图形、动效与浏览器原生能力：它是什么、何时用、浏览器兼容性及官方文档。
        </p>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的技术卡片。
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const badge = SUPPORT_BADGE[item.supportLevel]
            return (
              <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.category}
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold tracking-tight">{item.name}</h3>

                  <dl className="mt-3 space-y-2.5 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[var(--text-primary)]">它是什么</dt>
                      <dd className="mt-0.5 text-[var(--text-secondary)] leading-relaxed">
                        {item.whatIsIt}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[var(--text-primary)]">何时使用</dt>
                      <dd className="mt-0.5 text-[var(--text-secondary)] leading-relaxed">
                        {item.whenToUse}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-[var(--bg-subtle)] px-3 py-2">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                        <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                        浏览器支持
                      </dt>
                      <dd className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {item.browserSupport}
                      </dd>
                    </div>
                  </dl>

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
                      href={item.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      <span>官方文档</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  }
                />
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
