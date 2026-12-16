import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
import assert from 'node:assert/strict'

const html = readFileSync('index.html', 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
assert.ok(scripts.length, 'Missing inline script')
for (const [, source] of scripts) new Script(source)
const raw = html.match(/const rows\s*=\s*(\[.*?\])\s*,\s*logos\s*=/)
assert.ok(raw, 'Missing inline rows array')
const rows = JSON.parse(raw[1])
assert.ok(rows.length > 0)
for (const [i, row] of rows.entries()) {
  for (const field of ['n', 'u', 's']) {
    assert.ok(typeof row[field] === 'string' && row[field].trim(), 'Missing ' + field + ' at row ' + i)
  }
  assert.ok(Number.isInteger(row.c) && row.c >= 0 && row.c < 8, 'Unknown category at row ' + i)
}
console.log('Checked scripts and', rows.length, 'entries')
