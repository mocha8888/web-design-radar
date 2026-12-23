import { useMemo, useState } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import type { ImmersiveSiteItem } from '../types'
import { TagBar } from '../components/TagBar'
import { CardActions } from '../components/CardActions'
import { CopyButton } from '../components/CopyButton'
import { matchesQuery } from '../utils/format'

interface ImmersiveSectionProps {
  items: ImmersiveSiteItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
}

export function ImmersiveSection({
  items,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
}: ImmersiveSectionProps) {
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
        item.effect,
        item.prompt,
        ...item.likelyTech,
        ...item.tags,
      ])
    })
  }, [items, activeTag, searchQuery])

  return (
    <section aria-labelledby="section-immersive">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          03 · IMMERSIVE WEBSITES
        </span>
        <h2 id="section-immersive" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
          沉浸式标杆网站 Immersive Websites
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          精选 3D 滚动与强交互标杆案例，拆解视觉效果、推测技术栈，并附上可直接发给 AI 的原创复刻提示词。
        </p>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的沉浸式网站。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="h-4 w-4 opacity-60" />
                    </a>
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.likelyTech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-color)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>访问原站</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    核心效果拆解
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.effect}
                  </p>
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

                <div className="lg:col-span-7 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                      原创效果 AI 提示词
                    </span>
                    <CopyButton text={item.prompt} label="复制提示词" compact />
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.prompt}
                  </p>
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
