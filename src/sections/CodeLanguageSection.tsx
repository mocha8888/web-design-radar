import { useMemo, useState } from 'react'
import { ExternalLink, BookOpen, Bot } from 'lucide-react'
import type { CodeLanguageItem } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { matchesQuery } from '../utils/format'

interface CodeLanguageSectionProps {
  items: CodeLanguageItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function CodeLanguageSection({
  items,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: CodeLanguageSectionProps) {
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
        item.roleTag,
        item.whatFor,
        item.aiCollabTip,
        ...item.tags,
      ])
    })
  }, [items, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-code-language">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          06 · CODE LANGUAGE
        </span>
        <h2
          id="section-code-language"
          className="font-editorial mt-1 text-2xl sm:text-3xl font-normal"
        >
          代码语言地图 Code Language
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          专为 AI 辅助创作者整理：理解 HTML、CSS、JavaScript、TypeScript 与 GLSL 各自的角色和权威免费学习路径。
        </p>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的编程语言条目。
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-xl font-bold tracking-tight">{item.name}</h3>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-text)]">
                    {item.roleTag}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.whatFor}
                </p>

                <div className="mt-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    <Bot className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>与 AI 协作建议</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.aiCollabTip}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] mb-2">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <span>免费权威学习入口</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.learnLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    ))}
                  </div>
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
