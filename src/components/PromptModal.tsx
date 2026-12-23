import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import type { PromptItem } from '../types'

interface PromptModalProps {
  open: boolean
  editing: PromptItem | null
  onClose: () => void
  onSave: (data: {
    title: string
    category: string
    description: string
    content: string
    tags: string[]
  }) => void
}

export function PromptModal({ open, editing, onClose, onSave }: PromptModalProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('页面设计')
  const [description, setDescription] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title)
      setCategory(editing.category)
      setDescription(editing.description)
      setTagsInput(editing.tags.join(', '))
      setContent(editing.content)
    } else {
      setTitle('')
      setCategory('页面设计')
      setDescription('')
      setTagsInput('')
      setContent('')
    }
    setError('')
  }, [editing, open])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('请至少填写「标题」和「提示词内容」。')
      return
    }
    const tags = tagsInput
      .split(/[,，\s]+/)
      .map((t) => t.trim())
      .filter(Boolean)

    onSave({
      title: title.trim(),
      category: category.trim() || '自定义',
      description: description.trim(),
      content: content.trim(),
      tags: tags.length > 0 ? tags : ['Custom'],
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="surface-card w-full max-w-xl rounded-xl p-5 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
          <h2 id="prompt-modal-title" className="text-base font-semibold">
            {editing ? '编辑提示词' : '新增提示词'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            aria-label="关闭"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                标题 *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：移动端作品集重构提示词"
                className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                分类
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="页面设计 / 动效"
                className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
              一句话说明
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="这个提示词适合什么时候用？"
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
              标签（用逗号分隔）
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="例如：Layout, Tailwind, Dark UI"
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-sm font-mono focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
              提示词内容 *
            </label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="输入可直接复制给 AI 的完整指令..."
              className="w-full rounded-md border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-sm leading-relaxed focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
        </div>

        <div className="mt-5 flex items-center justify-end gap-2 border-t border-[var(--border-color)] pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            取消
          </button>
          <button
            type="submit"
            className="rounded-md bg-[var(--text-primary)] px-4 py-1.5 text-xs font-medium text-[var(--bg-page)] hover:opacity-90 cursor-pointer"
          >
            {editing ? '保存修改' : '添加到词库'}
          </button>
        </div>
      </form>
    </div>
  )
}
