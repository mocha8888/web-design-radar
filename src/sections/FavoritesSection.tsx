import { ExternalLink, Bookmark, StickyNote } from 'lucide-react'
import type { FavoriteMeta, SectionId } from '../types'
import { CardActions } from '../components/CardActions'
import { matchesQuery } from '../utils/format'

const SECTION_LABELS: Record<Exclude<SectionId, 'favorites'>, string> = {
  news: '前沿资讯',
  frontier: '前沿技术',
  immersive: '沉浸式网站',
  references: '灵感参考',
  'design-language': '设计语言',
  'code-language': '代码语言',
  github: '开源雷达',
  prompts: '提示词库',
}

interface FavoritesSectionProps {
  allItems: FavoriteMeta[]
  favorites: string[]
  notes: Record<string, string>
  searchQuery: string
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
  onJumpSection: (section: SectionId) => void
}

export function FavoritesSection({
  allItems,
  favorites,
  notes,
  searchQuery,
  onToggleFavorite,
  getNote,
  onSaveNote,
  onJumpSection,
}: FavoritesSectionProps) {
  const itemMap = new Map(allItems.map((i) => [i.id, i]))

  const savedIds = Array.from(new Set([...favorites, ...Object.keys(notes)]))
  const items = savedIds
    .map((id) => itemMap.get(id))
    .filter((item): item is FavoriteMeta => Boolean(item))
    .filter((item) =>
      matchesQuery(searchQuery, [item.title, item.subtitle, notes[item.id], ...item.tags]),
    )

  return (
    <section aria-labelledby="section-favorites">
      <div className="mb-6 border-b border-[var(--border-color)] pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
          SAVED &amp; NOTES
        </span>
        <h2 id="section-favorites" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
          我的收藏与笔记
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          汇总你在全站收藏的条目以及写过个人笔记的卡片。可通过顶部「备份 / 导入」随时导出 JSON。
        </p>
      </div>

      {items.length === 0 ? (
        <div className="surface-card rounded-xl p-10 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)]">
            <Bookmark className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-medium">还没有收藏或笔记</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            在任意板块点击卡片下方的「收藏」或「记笔记」，内容就会自动汇总到这里。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => {
            const fav = favorites.includes(item.id)
            const hasNote = Boolean(notes[item.id])
            return (
              <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpSection(item.section)}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] cursor-pointer"
                    >
                      {SECTION_LABELS[item.section]} →
                    </button>
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                      {fav && (
                        <span className="inline-flex items-center gap-0.5 text-[var(--accent-text)]">
                          <Bookmark className="h-3 w-3 fill-current" />
                          收藏
                        </span>
                      )}
                      {hasNote && (
                        <span className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400">
                          <StickyNote className="h-3 w-3" />
                          笔记
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-2 text-base font-semibold leading-snug">{item.title}</h3>
                  {item.subtitle && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                      {item.subtitle}
                    </p>
                  )}
                </div>

                <CardActions
                  itemId={item.id}
                  isFavorite={fav}
                  onToggleFavorite={onToggleFavorite}
                  note={getNote(item.id)}
                  onSaveNote={onSaveNote}
                  extra={
                    item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
                      >
                        <span>打开链接</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : undefined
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
