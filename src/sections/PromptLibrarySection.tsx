import { useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, RotateCcw } from 'lucide-react'
import type { PromptItem } from '../types'
import { TagBar } from '../components/TagBar'
import { CopyButton } from '../components/CopyButton'
import { CardActions } from '../components/CardActions'
import { PromptModal } from '../components/PromptModal'
import { matchesQuery } from '../utils/format'

interface PromptLibrarySectionProps {
  prompts: PromptItem[]
  searchQuery: string
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
  getNote: (id: string) => string
  onSaveNote: (id: string, content: string) => void
  onAddPrompt: (input: Omit<PromptItem, 'id' | 'updatedAt' | 'isCustom'>) => void
  onUpdatePrompt: (id: string, updates: Partial<Omit<PromptItem, 'id'>>) => void
  onDeletePrompt: (id: string) => void
  onResetPrompts: () => void
}

export function PromptLibrarySection({
  prompts,
  searchQuery,
  isFavorite,
  onToggleFavorite,
  getNote,
  onSaveNote,
  onAddPrompt,
  onUpdatePrompt,
  onDeletePrompt,
  onResetPrompts,
}: PromptLibrarySectionProps) {
  const [activeTag, setActiveTag] = useState('ALL')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<PromptItem | null>(null)

  const allTags = useMemo(() => {
    const set = new Set<string>()
    prompts.forEach((p) => {
      if (p.category) set.add(p.category)
      p.tags.forEach((t) => set.add(t))
    })
    return Array.from(set)
  }, [prompts])

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      if (activeTag !== 'ALL' && p.category !== activeTag && !p.tags.includes(activeTag)) {
        return false
      }
      return matchesQuery(searchQuery, [p.title, p.category, p.description, p.content, ...p.tags])
    })
  }, [prompts, activeTag, searchQuery])

  const openCreate = () => {
    setEditingItem(null)
    setModalOpen(true)
  }

  const openEdit = (item: PromptItem) => {
    setEditingItem(item)
    setModalOpen(true)
  }

  const handleSave = (data: {
    title: string
    category: string
    description: string
    content: string
    tags: string[]
  }) => {
    if (editingItem) {
      onUpdatePrompt(editingItem.id, data)
    } else {
      onAddPrompt(data)
    }
  }

  return (
    <section aria-labelledby="section-prompts">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-color)] pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
            08 · PROMPT LIBRARY
          </span>
          <h2 id="section-prompts" className="font-editorial mt-1 text-2xl sm:text-3xl font-normal">
            我的提示词库 Prompt Library
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            沉淀可复用的 AI 网页设计与代码重构提示词，支持随时新增、编辑、筛选与一键复制（本地持久化）。
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('确定恢复默认内置提示词吗？你当前对词库的修改将被重置。')) {
                onResetPrompts()
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>恢复默认</span>
          </button>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-page)] hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>新增提示词</span>
          </button>
        </div>
      </div>

      <div className="mb-5">
        <TagBar tags={allTags} activeTag={activeTag} onSelectTag={setActiveTag} />
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          没有匹配的提示词，点击右上角「新增提示词」添加一条吧。
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-text)]">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
                      aria-label={`编辑 ${item.title}`}
                      title="编辑"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`确定删除提示词「${item.title}」吗？`)) {
                          onDeletePrompt(item.id)
                        }
                      }}
                      className="rounded p-1.5 text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      aria-label={`删除 ${item.title}`}
                      title="删除"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-2 text-base font-bold">{item.title}</h3>
                {item.description && (
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.description}</p>
                )}

                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3 font-sans text-xs leading-relaxed text-[var(--text-primary)]">
                  {item.content}
                </pre>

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
                extra={<CopyButton text={item.content} label="复制提示词" compact />}
              />
            </article>
          ))}
        </div>
      )}

      <PromptModal
        open={modalOpen}
        editing={editingItem}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </section>
  )
}
