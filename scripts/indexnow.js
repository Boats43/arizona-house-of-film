// Submits URLs to IndexNow. Run after `npm run build` (noindex check reads dist/).
//
//   npm run indexnow -- https://arizonahouseoffilm.com/blog/some-post
//   npm run indexnow -- --sitemaps
//   add --dry-run to print the list without sending

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = path.join(ROOT, 'public')
const DIST = path.join(ROOT, 'dist')

const HOST = 'arizonahouseoffilm.com'
const ORIGIN = `https://${HOST}/`
const KEY = '4ab43042fa4d8161bdab42e9a5e20d0'
const KEY_LOCATION = `${ORIGIN}${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_URLS = 10000

const STATUS = {
  200: 'OK: URLs submitted',
  202: 'Accepted: URLs received, key validation pending',
  400: 'Bad request: invalid format',
  403: 'Forbidden: key not valid (key file missing or content does not match)',
  422: 'Unprocessable: URLs do not belong to the host, or key does not match the protocol',
  429: 'Too many requests: treated as potential spam, wait before retrying',
}

function readLocs(file) {
  const xml = fs.readFileSync(file, 'utf8')
  return [...xml.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'))
}

// public/sitemap.xml is an index: each <loc> names another sitemap file in public/.
function sitemapUrls() {
  return readLocs(path.join(PUBLIC, 'sitemap.xml')).flatMap(loc => {
    const name = path.basename(new URL(loc).pathname)
    return readLocs(path.join(PUBLIC, name))
  })
}

function prerenderedFile(url) {
  const pathname = decodeURIComponent(new URL(url).pathname)
  return path.join(DIST, pathname, 'index.html')
}

function isNoindex(html) {
  return (html.match(/<meta\b[^>]*>/gi) || []).some(
    tag => /name=["']robots["']/i.test(tag) && /noindex/i.test(tag),
  )
}

function collect(input) {
  const urls = new Set()
  const skipped = { offSite: [], noindex: [] }
  const unverified = []

  for (const raw of input) {
    if (!raw.startsWith(ORIGIN)) {
      skipped.offSite.push(raw)
      continue
    }
    const url = new URL(raw).href
    if (urls.has(url)) continue

    const file = prerenderedFile(url)
    if (!fs.existsSync(file)) {
      unverified.push(url)
    } else if (isNoindex(fs.readFileSync(file, 'utf8'))) {
      if (!skipped.noindex.includes(url)) skipped.noindex.push(url)
      continue
    }
    urls.add(url)
  }

  return { urls: [...urls], skipped, unverified }
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const useSitemaps = args.includes('--sitemaps')
  const unknown = args.filter(a => a.startsWith('--') && a !== '--dry-run' && a !== '--sitemaps')
  const explicit = args.filter(a => !a.startsWith('--'))

  if (unknown.length || (!useSitemaps && !explicit.length)) {
    console.error('Usage: node scripts/indexnow.js [--dry-run] (--sitemaps | <url> ...)')
    process.exit(1)
  }
  if (!fs.existsSync(DIST)) {
    console.error('dist/ not found. Run `npm run build` first so noindex pages can be skipped.')
    process.exit(1)
  }

  const input = useSitemaps ? [...sitemapUrls(), ...explicit] : explicit
  const { urls, skipped, unverified } = collect(input)

  for (const u of skipped.offSite) console.log(`skip (not ${ORIGIN}): ${u}`)
  for (const u of skipped.noindex) console.log(`skip (noindex): ${u}`)
  for (const u of unverified) console.log(`warning (no prerendered page in dist/): ${u}`)

  if (urls.length > MAX_URLS) console.log(`warning: ${urls.length} URLs, keeping the first ${MAX_URLS}`)
  const urlList = urls.slice(0, MAX_URLS)

  console.log(
    `\n${input.length} input, ${urlList.length} to submit, ${skipped.noindex.length} noindex, ` +
    `${skipped.offSite.length} off-site, ${unverified.length} without a prerendered page`,
  )

  if (!urlList.length) return

  if (dryRun) {
    console.log('\nDry run, nothing sent:')
    for (const u of urlList) console.log(u)
    console.log(`\nCount: ${urlList.length}`)
    return
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  })
  console.log(`IndexNow responded ${res.status}: ${STATUS[res.status] || 'unexpected status'}`)
  if (res.status !== 200 && res.status !== 202) process.exitCode = 1
}

main().catch(err => {
  console.error(err.message)
  process.exit(1)
})
