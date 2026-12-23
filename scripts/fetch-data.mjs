import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { XMLParser } from 'fast-xml-parser'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DATA_DIR = path.join(ROOT, 'public', 'data')
const NEWS_PATH = path.join(DATA_DIR, 'news.json')
const GITHUB_PATH = path.join(DATA_DIR, 'github.json')

const USER_AGENT = 'WebDesignRadarBot/1.0 (+https://github.com/web-design-radar)'
const FETCH_TIMEOUT_MS = 15000

const RSS_SOURCES = [
  {
    name: 'Smashing Magazine',
    url: 'https://www.smashingmagazine.com/feed/',
    defaultTags: ['Frontend', 'Design'],
    limit: 8,
  },
  {
    name: 'CSS-Tricks',
    url: 'https://css-tricks.com/feed/',
    defaultTags: ['CSS', 'Frontend'],
    limit: 8,
  },
  {
    name: 'Codrops',
    url: 'https://tympanus.net/codrops/feed/',
    defaultTags: ['Creative Dev', 'Motion'],
    limit: 8,
  },
  {
    name: 'web.dev',
    url: 'https://web.dev/static/blog/feed.xml',
    fallbackUrl: 'https://web.dev/feed.xml',
    defaultTags: ['Web Platform', 'Performance'],
    limit: 8,
  },
]

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: true,
})

function daysAgoISO(days) {
  const d = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
  return d.toISOString().slice(0, 10)
}

async function readJsonSafe(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw)
  } catch {
    return null
  }
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        ...(options.headers || {}),
      },
    })
    return res
  } finally {
    clearTimeout(timer)
  }
}

function decodeHtmlEntities(str) {
  if (!str) return ''
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;/g, '"')
}

function stripHtml(html) {
  if (!html) return ''
  const text = decodeHtmlEntities(String(html))
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > 220 ? `${text.slice(0, 217).trimEnd()}…` : text
}

function textOf(node) {
  if (node == null) return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (typeof node === 'object') {
    if ('#text' in node) return String(node['#text'])
    if ('@_href' in node) return String(node['@_href'])
  }
  return ''
}

function normalizeArray(val) {
  if (!val) return []
  return Array.isArray(val) ? val : [val]
}

function extractLink(entry) {
  const link = entry.link
  if (!link) return ''
  if (typeof link === 'string') return link.trim()
  if (Array.isArray(link)) {
    const alt = link.find((l) => l && l['@_rel'] === 'alternate' && l['@_href'])
    const first = alt || link.find((l) => l && (l['@_href'] || typeof l === 'string'))
    return typeof first === 'string' ? first.trim() : String(first?.['@_href'] || '').trim()
  }
  if (typeof link === 'object') {
    return String(link['@_href'] || link['#text'] || '').trim()
  }
  return ''
}

function extractTags(entry, defaultTags) {
  const rawCats = normalizeArray(entry.category)
  const extracted = rawCats
    .map((c) => {
      if (typeof c === 'string') return c.trim()
      if (c && typeof c === 'object') return String(c['@_term'] || c['@_label'] || c['#text'] || '').trim()
      return ''
    })
    .filter((t) => t && t.length <= 24)
    .slice(0, 3)

  return extracted.length > 0 ? extracted : defaultTags
}

function parseDate(raw) {
  const s = textOf(raw).trim()
  if (!s) return new Date().toISOString()
  const d = new Date(s)
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString()
}

function makeStableId(prefix, urlOrTitle) {
  let hash = 0
  for (let i = 0; i < urlOrTitle.length; i++) {
    hash = (hash * 31 + urlOrTitle.charCodeAt(i)) >>> 0
  }
  return `${prefix}-${hash.toString(36)}`
}

async function fetchRssSource(source) {
  const urlsToTry = [source.url, ...(source.fallbackUrl ? [source.fallbackUrl] : [])]
  let lastError = null

  for (const feedUrl of urlsToTry) {
    try {
      const res = await fetchWithTimeout(feedUrl, {
        headers: { Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
      })
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${feedUrl})`)
      }
      const xml = await res.text()
      const parsed = xmlParser.parse(xml)

      // RSS 2.0
      if (parsed?.rss?.channel?.item) {
        const rawItems = normalizeArray(parsed.rss.channel.item).slice(0, source.limit)
        const items = rawItems
          .map((entry) => {
            const title = decodeHtmlEntities(textOf(entry.title)).trim()
            const url = extractLink(entry)
            const summary = stripHtml(
              textOf(entry.description) || textOf(entry['content:encoded']) || '',
            )
            const publishedAt = parseDate(entry.pubDate || entry['dc:date'])
            const tags = extractTags(entry, source.defaultTags)
            return {
              id: makeStableId('news', url || `${source.name}-${title}`),
              title,
              source: source.name,
              url,
              publishedAt,
              summary: summary || '点击原文查看完整内容。',
              tags,
            }
          })
          .filter((item) => item.title && item.url)

        if (items.length > 0) return items
      }

      // Atom 1.0
      if (parsed?.feed?.entry) {
        const rawEntries = normalizeArray(parsed.feed.entry).slice(0, source.limit)
        const items = rawEntries
          .map((entry) => {
            const title = decodeHtmlEntities(textOf(entry.title)).trim()
            const url = extractLink(entry)
            const summary = stripHtml(textOf(entry.summary) || textOf(entry.content) || '')
            const publishedAt = parseDate(entry.published || entry.updated)
            const tags = extractTags(entry, source.defaultTags)
            return {
              id: makeStableId('news', url || `${source.name}-${title}`),
              title,
              source: source.name,
              url,
              publishedAt,
              summary: summary || '点击原文查看完整内容。',
              tags,
            }
          })
          .filter((item) => item.title && item.url)

        if (items.length > 0) return items
      }

      throw new Error(`Feed parsed but yielded 0 items (${feedUrl})`)
    } catch (err) {
      lastError = err
    }
  }

  throw lastError || new Error(`Failed to fetch ${source.name}`)
}

async function updateNews() {
  const prev = await readJsonSafe(NEWS_PATH)
  const prevIsReal = prev && !prev.isSample
  const now = new Date().toISOString()

  const nextSources = {}
  const collectedItems = []

  for (const src of RSS_SOURCES) {
    try {
      const items = await fetchRssSource(src)
      collectedItems.push(...items)
      nextSources[src.name] = {
        status: 'ok',
        count: items.length,
        updatedAt: now,
      }
      console.log(`[RSS OK] ${src.name}: ${items.length} items`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.warn(`[RSS FALLBACK] ${src.name} failed (${msg}) — keeping old data`)

      const oldItems = prevIsReal
        ? (prev.items || []).filter((item) => item.source === src.name)
        : []
      collectedItems.push(...oldItems)
      nextSources[src.name] = {
        status: 'fallback',
        count: oldItems.length,
        updatedAt: prevIsReal ? prev.sources?.[src.name]?.updatedAt || prev.lastUpdated : now,
        error: msg,
      }
    }
  }

  collectedItems.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  const allFailed = Object.values(nextSources).every((s) => s.status === 'fallback')
  const output = {
    isSample: false,
    lastUpdated: allFailed && prevIsReal ? prev.lastUpdated : now,
    sources: nextSources,
    items: collectedItems,
  }

  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(NEWS_PATH, `${JSON.stringify(output, null, 2)}\n`, 'utf8')
  console.log(`[NEWS SAVED] Total ${collectedItems.length} items -> public/data/news.json`)
}

async function fetchGitHubSearch(query, perPage = 12) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${perPage}`
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  const res = await fetchWithTimeout(url, { headers })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`GitHub API HTTP ${res.status}: ${body.slice(0, 120)}`)
  }
  const data = await res.json()
  return Array.isArray(data.items) ? data.items : []
}

function mapGitHubRepo(repo, category) {
  return {
    id: `gh-${repo.id}`,
    fullName: repo.full_name,
    url: repo.html_url,
    description: repo.description || '',
    category,
    stars: Number(repo.stargazers_count || 0),
    updatedAt: repo.pushed_at || repo.updated_at || new Date().toISOString(),
    license: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
      ? repo.license.spdx_id
      : repo.license?.name || 'Unspecified',
    language: repo.language || '',
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [],
  }
}

async function updateGitHub() {
  const prev = await readJsonSafe(GITHUB_PATH)
  const prevIsReal = prev && !prev.isSample
  const now = new Date().toISOString()

  const recent90 = daysAgoISO(90)
  const recent180 = daysAgoISO(180)

  const categories = [
    {
      key: 'Web Design Repos',
      category: 'web-design',
      queries: [
        { q: `topic:threejs pushed:>${recent90} stars:>1000 archived:false`, perPage: 8 },
        { q: `topic:design-system pushed:>${recent90} stars:>2000 archived:false`, perPage: 8 },
      ],
      maxItems: 14,
    },
    {
      key: 'AI Agent Skills',
      category: 'ai-skills',
      queries: [
        { q: `topic:agent-skills pushed:>${recent180} stars:>100 archived:false`, perPage: 12 },
      ],
      maxItems: 12,
    },
  ]

  const nextSources = {}
  const seen = new Set()
  const collectedItems = []

  for (const cat of categories) {
    try {
      const catRepos = []
      const catErrors = []

      for (const { q, perPage } of cat.queries) {
        try {
          const repos = await fetchGitHubSearch(q, perPage)
          for (const repo of repos) {
            if (seen.has(repo.full_name)) continue
            seen.add(repo.full_name)
            catRepos.push(mapGitHubRepo(repo, cat.category))
          }
        } catch (err) {
          catErrors.push(err instanceof Error ? err.message : String(err))
        }
      }

      if (catRepos.length === 0) {
        throw new Error(catErrors.join('; ') || 'No matching repositories returned')
      }

      catRepos.sort((a, b) => b.stars - a.stars)
      const trimmed = catRepos.slice(0, cat.maxItems)
      collectedItems.push(...trimmed)
      nextSources[cat.key] = {
        status: 'ok',
        count: trimmed.length,
        updatedAt: now,
      }
      console.log(`[GITHUB OK] ${cat.key}: ${trimmed.length} repos`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.warn(`[GITHUB FALLBACK] ${cat.key} failed (${msg}) — keeping old data`)

      const oldItems = prevIsReal
        ? (prev.items || []).filter((item) => item.category === cat.category)
        : []
      for (const item of oldItems) {
        if (!seen.has(item.fullName)) {
          seen.add(item.fullName)
          collectedItems.push(item)
        }
      }
      nextSources[cat.key] = {
        status: 'fallback',
        count: oldItems.length,
        updatedAt: prevIsReal ? prev.sources?.[cat.key]?.updatedAt || prev.lastUpdated : now,
        error: msg,
      }
    }
  }

  const allFailed = Object.values(nextSources).every((s) => s.status === 'fallback')
  const output = {
    isSample: false,
    lastUpdated: allFailed && prevIsReal ? prev.lastUpdated : now,
    sources: nextSources,
    items: collectedItems,
  }

  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(GITHUB_PATH, `${JSON.stringify(output, null, 2)}\n`, 'utf8')
  console.log(`[GITHUB SAVED] Total ${collectedItems.length} repos -> public/data/github.json`)
}

async function main() {
  console.log('=== Web Design Radar: Fetching live data ===')
  await updateNews()
  await updateGitHub()
  console.log('=== Done ===')
}

main().catch((err) => {
  console.error('Fatal fetch error:', err)
  process.exitCode = 1
})
