import { useMemo, useState } from 'react'
import type { DesignLanguageItem } from '../types'
import { DesignDemo } from '../components/DesignDemo'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { CopyButton } from '../components/CopyButton'
import { matchesQuery } from '../utils/format'

interface DesignLanguageSectionProps {
  items: DesignLanguageItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function DesignLanguageSection({
  items,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: DesignLanguageSectionProps) {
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
        item.chineseName,
        item.summary,
        item.prompt,
        ...item.traits,
        ...item.tags,
      ])
    })
  }, [items, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-design-language">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          05 · DESIGN LANGUAGE
        </span>
        <h2
          id="section-design-language"
          className="font-editorial mt-1 text-2xl sm:text-3xl font-normal"
        >
          设计语言词典 Design Language
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          用纯 CSS 实时演示常见界面设计语言，附带视觉特征与可直接发给 AI 的提示词。
        </p>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的设计语言。
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                {/* Pure CSS live miniature demo */}
                <DesignDemo type={item.demoType} />

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-tight">{item.name}</h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {item.chineseName}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1 text-xs text-[var(--text-secondary)]">
                  {item.traits.map((trait) => (
                    <li key={trait} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      AI PROMPT
                    </span>
                    <CopyButton text={item.prompt} label="复制提示词" compact />
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.prompt}
                  </p>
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
              />
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
