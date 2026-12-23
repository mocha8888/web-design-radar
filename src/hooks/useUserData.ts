import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { defaultPrompts } from '../data/defaultPrompts'
import type { PromptItem, UserBackupPayload } from '../types'

const KEYS = {
  favorites: 'wdr_favorites_v1',
  notes: 'wdr_notes_v1',
  prompts: 'wdr_prompts_v1',
  theme: 'wdr_theme_v1',
}

export function useUserData() {
  const [favorites, setFavorites] = useLocalStorage<string[]>(KEYS.favorites, [])
  const [notes, setNotes] = useLocalStorage<Record<string, string>>(KEYS.notes, {})
  const [prompts, setPrompts] = useLocalStorage<PromptItem[]>(KEYS.prompts, defaultPrompts)
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(KEYS.theme, 'light')

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites],
  )

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev],
      )
    },
    [setFavorites],
  )

  const getNote = useCallback((id: string) => notes[id] ?? '', [notes])

  const setNote = useCallback(
    (id: string, content: string) => {
      const trimmed = content.trim()
      setNotes((prev) => {
        if (!trimmed) {
          const next = { ...prev }
          delete next[id]
          return next
        }
        return { ...prev, [id]: content }
      })
    },
    [setNotes],
  )

  const addPrompt = useCallback(
    (input: Omit<PromptItem, 'id' | 'updatedAt' | 'isCustom'>) => {
      const item: PromptItem = {
        ...input,
        id: `prompt-custom-${Date.now()}`,
        isCustom: true,
        updatedAt: new Date().toISOString().slice(0, 10),
      }
      setPrompts((prev) => [item, ...prev])
    },
    [setPrompts],
  )

  const updatePrompt = useCallback(
    (id: string, updates: Partial<Omit<PromptItem, 'id'>>) => {
      setPrompts((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, ...updates, updatedAt: new Date().toISOString().slice(0, 10) }
            : p,
        ),
      )
    },
    [setPrompts],
  )

  const deletePrompt = useCallback(
    (id: string) => {
      setPrompts((prev) => prev.filter((p) => p.id !== id))
    },
    [setPrompts],
  )

  const resetPrompts = useCallback(() => {
    setPrompts(defaultPrompts)
  }, [setPrompts])

  const exportBackup = useCallback((): UserBackupPayload => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      favorites,
      notes,
      prompts,
    }
  }, [favorites, notes, prompts])

  const importBackup = useCallback(
    (rawText: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(rawText) as Partial<UserBackupPayload>
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, message: 'JSON 格式无效，请检查文件内容。' }
        }
        if (Array.isArray(parsed.favorites)) {
          setFavorites(parsed.favorites.filter((x): x is string => typeof x === 'string'))
        }
        if (parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)) {
          const cleanNotes: Record<string, string> = {}
          for (const [k, v] of Object.entries(parsed.notes)) {
            if (typeof v === 'string' && v.trim()) {
              cleanNotes[k] = v
            }
          }
          setNotes(cleanNotes)
        }
        if (Array.isArray(parsed.prompts)) {
          const validPrompts = parsed.prompts.filter(
            (p): p is PromptItem =>
              Boolean(p) &&
              typeof p.id === 'string' &&
              typeof p.title === 'string' &&
              typeof p.content === 'string',
          )
          if (validPrompts.length > 0) {
            setPrompts(validPrompts)
          }
        }
        return { ok: true, message: '导入成功，收藏、笔记与提示词已更新。' }
      } catch {
        return { ok: false, message: '解析 JSON 失败，请确认选择的是本工具导出的备份文件。' }
      }
    },
    [setFavorites, setNotes, setPrompts],
  )

  return {
    favorites,
    notes,
    prompts,
    theme,
    setTheme,
    isFavorite,
    toggleFavorite,
    getNote,
    setNote,
    addPrompt,
    updatePrompt,
    deletePrompt,
    resetPrompts,
    exportBackup,
    importBackup,
  }
}
