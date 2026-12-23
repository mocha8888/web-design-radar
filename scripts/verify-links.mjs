import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const FILES_TO_SCAN = [
  'src/data/frontierTech.ts',
  'src/data/immersiveSites.ts',
  'src/data/references.ts',
  'src/data/codeLanguages.ts',
  'scripts/fetch-data.mjs',
]

const URL_REGEX = /https?:\/\/[^\s'"`<>)]+/g
const TIMEOUT_MS = 12000

async function checkUrl(url) {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  }

  for (const method of ['HEAD', 'GET']) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        signal: controller.signal,
        headers,
      })
      clearTimeout(timer)
      if (res.status >= 200 && res.status < 400) {
        return { url, state: 'ok', status: res.status, method }
      }
      // Retry with GET if HEAD was rejected
      if (method === 'HEAD') continue
      if (res.status === 403 || res.status === 429) {
        return { url, state: 'waf', status: res.status, method }
      }
      return { url, state: 'fail', status: res.status, method }
    } catch (err) {
      clearTimeout(timer)
      if (method === 'HEAD') continue
      return {
        url,
        state: 'fail',
        status: 'ERR',
        error: err instanceof Error ? err.message : String(err),
      }
    }
  }
  return { url, state: 'fail', status: 'UNKNOWN' }
}

async function main() {
  const urlSet = new Set()

  for (const rel of FILES_TO_SCAN) {
    const content = await fs.readFile(path.join(ROOT, rel), 'utf8')
    const matches = content.match(URL_REGEX) || []
    for (const raw of matches) {
      // Skip template strings or bot user-agent placeholder URL
      if (raw.includes('${') || raw.includes('github.com/web-design-radar') || raw.includes('api.github.com')) {
        continue
      }
      urlSet.add(raw.replace(/[.,;]+$/, ''))
    }
  }

  const urls = Array.from(urlSet)
  console.log(`Checking ${urls.length} curated & feed URLs...\n`)

  const results = []
  const concurrency = 5
  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency)
    const batchRes = await Promise.all(batch.map(checkUrl))
    results.push(...batchRes)
  }

  let okCount = 0
  let wafCount = 0
  let failed = 0
  for (const r of results) {
    if (r.state === 'ok') {
      okCount++
      console.log(`  [OK   ${r.status}] ${r.url}`)
    } else if (r.state === 'waf') {
      wafCount++
      console.log(`  [WAF  ${r.status}] ${r.url} (live site with anti-bot protection; opens normally in browser)`)
    } else {
      failed++
      console.log(`  [FAIL ${r.status}] ${r.url} ${r.error ? `(${r.error})` : ''}`)
    }
  }

  console.log(
    `\nSummary: ${okCount} OK, ${wafCount} WAF-protected (403/429), ${failed} broken/unreachable out of ${results.length}.`,
  )
  if (failed > 0) {
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
