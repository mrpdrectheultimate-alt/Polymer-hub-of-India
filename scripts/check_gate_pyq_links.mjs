#!/usr/bin/env node
// Monthly / Stage 1 link-health check for GATE XE5 PYQ official PDF links
// Verifies HTTP 200, application/pdf Content-Type, and %PDF magic header for every configured URL.

import fs from 'node:fs'
import path from 'node:path'

const DATA_FILE = path.join(process.cwd(), 'src', 'lib', 'data', 'gate-knowledge-data.ts')

function extractPyqUrls(source) {
  const urls = []
  const re = /year:\s*(\d{4})[\s\S]*?officialQuestionPaperPdfUrl:\s*(?:'([^']+)'|null)[\s\S]*?officialAnswerKeyPdfUrl:\s*(?:'([^']+)'|null)/g
  let m
  while ((m = re.exec(source)) !== null) {
    const year = Number(m[1])
    if (m[2]) urls.push({ year, kind: 'Paper PDF', url: m[2] })
    if (m[3]) urls.push({ year, kind: 'Answer Key', url: m[3] })
  }
  return urls
}

async function checkPdfUrl(entry) {
  try {
    const res = await fetch(entry.url, {
      method: 'GET',
      headers: {
        'User-Agent': 'PolymerHub-LinkHealthCheck/1.0',
        Range: 'bytes=0-1023',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    })
    const ctype = res.headers.get('content-type') || ''
    const buf = Buffer.from(await res.arrayBuffer())
    const magic = buf.subarray(0, 5).toString('ascii')
    const ok = (res.status === 200 || res.status === 206) && ctype.toLowerCase().includes('application/pdf') && magic.startsWith('%PDF-')
    return {
      ...entry,
      status: res.status,
      contentType: ctype.split(';')[0].trim(),
      isPdfMagic: magic.startsWith('%PDF-'),
      ok,
    }
  } catch (err) {
    return {
      ...entry,
      status: 'ERR',
      contentType: '',
      isPdfMagic: false,
      error: err instanceof Error ? err.message : String(err),
      ok: false,
    }
  }
}

async function main() {
  const src = fs.readFileSync(DATA_FILE, 'utf8')
  const entries = extractPyqUrls(src)
  if (entries.length === 0) {
    console.error('No PYQ URLs extracted from', DATA_FILE)
    process.exit(1)
  }

  console.log(`Checking ${entries.length} official GATE PYQ PDF URLs...`)
  const results = []
  for (const entry of entries) {
    const r = await checkPdfUrl(entry)
    results.push(r)
    const icon = r.ok ? 'PASS' : 'FAIL'
    console.log(`[${icon}] ${r.year} ${r.kind.padEnd(10)} | HTTP ${r.status} | ${r.contentType || r.error} | ${r.url}`)
  }

  const failures = results.filter((r) => !r.ok)
  console.log(`\nSummary: ${results.length - failures.length}/${results.length} passed, ${failures.length} failed.`)
  if (failures.length > 0) process.exit(1)
}

main()
