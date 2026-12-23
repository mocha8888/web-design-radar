import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import type { ReferenceItem } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { matchesQuery } from '../utils/format'

interface ReferencesSectionProps {
  items: ReferenceItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function ReferencesSection({
  items,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: ReferencesSectionProps) {
  const [activeTag, setActiveTag] = useState('ALL')

  const allTags = useMemo(() => {
    const set = new Set<string>()
    items.forEach((i) => i.tags.forEach((t) => set.add(t)))
    return Array.from(set)
  }, [items])

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (activeTag !== 'ALL' && !item.tags.includes(activeTag)) return false
      return matchesQuery(searchQuery, [item.name, item.description, item.bestFor, ...item.tags])
    })
  }, [items, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-references">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          04 · REFERENCES
        </span>
        <h2 id="section-references" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
          灵感参考站 References
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          做设计前快速「洗眼睛」的常备导航：Awwwards、Godly、Mobbin 及精选排版库。
        </p>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的灵感参考站。
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[var(--accent-text)] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </h3>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <div className="mt-3 rounded-md bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">最适合：</span>
                  {item.bestFor}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] cursor-pointer"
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
                    <span>打开</span>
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
