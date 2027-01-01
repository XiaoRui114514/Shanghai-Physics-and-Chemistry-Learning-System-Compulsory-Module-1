// 运行 node verify.mjs。只读取成品数据，不需要浏览器或联网。
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
let raw = ['bank.js', 'samples.js', 'lab.js', 'support.js', 'review.js', 'app.js']
  .map((n) => readFileSync(new URL(n, import.meta.url), 'utf8'))
  .join('\n')
const {
  Q, L, basics, bridges, labs, samples, structures, templateIDs, checks, peers, clues,
  validate, reading, lessonDiagram, partChecks, focusFor, practiceTarget, evidence, S,
} = runInNewContext(
  raw.split('window.onhashchange')[0] + `
  ;({ Q, L, basics, bridges, labs, samples, structures, templateIDs, checks, peers, clues,
      validate, reading, lessonDiagram, partChecks, focusFor, practiceTarget, evidence, S })`,
)
for (let l of Object.values(L)) {
  assert(l.qs.length >= (l.s === 'C' ? 3 : 2), l.id)
  for (let i of bridges[l.id].split(' ')) assert(L[i], i)
  assert(l.recall && l.rule && l.pit && l.example && l.base && (!l.lab || labs[l.lab]), l.id)
}
const all = Object.values(Q)
assert.equal(new Set(all.map((q) => q.prompt)).size, all.length)
for (let q of all) {
  assert(q.key && q.prompt && q.hint && q.idea && q.trap && q.why, q.id)
  if (q.opts.length)
    assert(q.opts.length === 4 && /^[ABCD]+$/.test(q.key) && q.key.length > 1 === (q.kind === '多选'), q.id)
  if (q.key.includes('^')) assert.equal(q.key.split('^').length, q.why.split('^').length, q.id)
}
let core = [...basics('C'), ...basics('P')]
assert.deepEqual([basics('P').length, basics('C').length], [66, 71])
const mapped = new Set()
for (const { title, ask, answer, ids } of checks) {
  assert(title && ask && answer && ids.length >= 2, title)
  for (const id of ids) {
    assert(Q[id]?.l.s === 'P' && !mapped.has(id), id)
    mapped.add(id)
    assert(ids.includes(practiceTarget(id)) && practiceTarget(id) !== id, id)
  }
}
for (const id of Object.keys(Q)) {
  const candidates = peers(id)
  assert(candidates.length && candidates.every((i) => Q[i]?.l.s === Q[id].l.s && i !== id), id)
  if (['P21', 'P22', 'P23'].includes(Q[id].l.id)) assert(mapped.has(id), id)
}
for (const [id, parts] of Object.entries(partChecks)) {
  assert.equal(parts.length, Q[id].key.split('^').length, id)
  parts.forEach((target, n) => {
    const item = focusFor(id, '第 ' + (n + 1) + ' 问')
    assert(item.ids.includes(target) && peers(id).includes(target), target)
  })
}
for (const [id, tips] of Object.entries(clues))
  for (const value of Object.keys(tips)) {
    const q = Q[id]
    if (q.opts.length) assert(/^[ABCD]$/.test(value) && value !== q.key, id)
    else assert(Number.isFinite(+value) && +value !== +q.key.slice(1), id)
  }
for (const id of ['P21', 'P22', 'P23']) assert(lessonDiagram(id).includes('<svg'), id)
assert.equal((reading('P23-1').match(/<circle /g) || []).length, 6)
assert.match(reading('P23-3'), /<td>2<\/td><td>6<\/td><td>12<\/td><td>20<\/td>/)

// 用合成记录检查 v1 兼容性。旧记录没有换题、提示和猜测标记。
const originalCounts = {
  P: [3,5,4,3,6,3,4,4,3,3,3,3,5,3,5,2,3,3,2,2],
  C: [4,5,5,5,5,6,3,5,4,4,3,4,4,3,3,3,4,3,4,3,3,3,4,3,3,3],
}
const legacy = {
  v: 1, subject: 'P', theme: 'auto', draft: { 'C01-1': 'B' }, cards: { P01: { due: 1, n: 0 } },
  logs: {}, errors: {}, last: { P: 'P01-1' }, free: { C: 'C01-1' },
  run: { ids: ['P01-1', 'P02-5'], i: 1, how: '自组卷', from: 'drill', results: { 'P01-1': false } },
}
for (const [s, counts] of Object.entries(originalCounts))
  counts.forEach((n, i) => {
    for (let j = 1; j <= n; j++) {
      const id = s + String(i + 1).padStart(2, '0') + '-' + j
      legacy.logs[id] = [{ t: 1, a: '', ok: false, part: '', reason: '' }]
      legacy.errors[id] = { due: 2, state: 0 }
    }
  })
const restored = validate(legacy)
for (const key of ['draft', 'logs', 'errors', 'cards', 'free', 'last'])
  assert.deepEqual(JSON.parse(JSON.stringify(restored[key])), legacy[key])
assert.equal(restored.run.ids[restored.run.i], 'P02-5')
assert.throws(() => validate({ ...legacy, errors: { invalid: { state: 0, due: 0 } } }))
S.logs['P23-3'] = [{ t: 1, ok: false, part: '第 2 问' }]
assert.equal(practiceTarget('P23-3'), 'P18-4')
S.logs['P18-4'] = [{ t: 2, ok: true, forId: 'P23-3', help: true }]
assert.match(evidence('P23-3'), /借助提示答对/)
S.logs['P18-4'][0].guess = true
assert.match(evidence('P23-3'), /还不确定/)
S.logs = {}
console.log('Verified', checks.length, 'concepts and', Object.keys(legacy.logs).length, 'legacy IDs')
assert.equal(new Set(samples.map((a) => a[2])).size, samples.length)
for (let s of ['P', 'C'])
  console.log(
    s,
    all.filter((q) => q.l.s === s).length,
    'questions',
    samples.filter((x) => x[0] === s).length,
    'paper excerpts',
  )
const computed = {
  'P01-1': ((3 + 11) / 2) * 4,
  'P02-1': (30 + 40) / 2,
  'P03-1': 20 ** 2 / (2 * 5),
  'P05-2': (5 + 3) / 2,
  'P08-1': 6 / (0.15 - 0.12),
  'P10-1': 50 * Math.sqrt(1 - 0.8 ** 2),
  'P11-1': 40 / (2 * Math.cos(Math.PI / 3)),
  'P19-1': (2 * 10 - 20) / 2,
  'P01-4': (6 * 2 + 6 * 4 / 2) / 6,
  'P04-5': (30 - 50) / 10,
  'P18-4': (0.08 - 0.02) / 0.2,
  'P21-3': Math.sqrt(4.5 / 0.020),
  'P21-6': 0.12 / 0.030,
  'P22-2': 60 * 0.25,
  'P23-2': (2 + 1) / 50,
  'P23-4': (0.03 - 0.05) / 0.1 ** 2,
  'C06-1': 8 / 32,
  'C15-2': (0.2 * 2) / 2,
}
for (let q of all.filter((q) => q.key.startsWith('#')))
  assert(Math.abs(+q.key.slice(1) - computed[q.id]) < 1e-7, q.id)
const results = {
  'P01-2': [6 * 1.5, 6 * 2, 21 / 5],
  'P02-2': [(45 + 5) / 10, (50 * 5) / 2],
  'P02-4': [Math.sqrt(0.196 / 4.9)],
  'P03-2': [(54 / 3.6) * 0.6, 9 + 225 / 10],
  'P03-4': [(6 ** 2 - 18 ** 2) / (2 * 48), 36 / 6],
  'P04-3': [0 - 3, 5 + 2],
  'P05-4': [4 / 2, 4 / (2 / 2)],
  'P06-2': [0.015 / 0.005],
  'P06-3': [(9 - 1) / 4],
  'P08-3': [100 - 30, 70 * 0.3],
  'P09-2': [Math.hypot(6, 8)],
  'P10-2': [10 * 0.5, (5 * 2 * 2) / 2],
  'P10-3': [100 * 0.8, 100 * 0.6 + 80 * 0.25],
  'P11-2': [30 / 0.6, (30 * 0.8) / 0.6],
  'P13-2': [(5 - 1) / 0.8],
  'P13-3': [32 / 16, 2 * 2 + 2 * 0.2 * 10, 64 / 4],
  'P14-1': [0.6 / 1.5],
  'P15-2': [120 / 60],
  'P15-3': [((7 + 3) * 2) / 2],
  'P16-1': [20 / 5, (20 * 3) / 5],
  'P16-2': [2 * 1.5],
  'P17-2': [(100 - 4) / 24],
  'P18-1': [0.08 / 0.4],
  'P18-2': [0.5 / 0.25, 1 / 0.5 - 2 * 0.25],
  'P19-2': [3 * 10, 10 / 2, 10],
  'P22-3': [50 - 10, (50 - 10) * 0.2, 0.2 * 10, 6 ** 2 / (2 * 0.2 * 10)],
  'P23-3': [5 / 50, (12 - 2) / 100 / 0.2, (12 - 2 * 6 + 2) / 100 / 0.1 ** 2],
  'C03-3': [0.3, 0.3 / 2],
  'C06-2': [(11 / 44) * 2 * 6.02],
  'C06-4': [0.1 * 17],
  'C07-3': [0.44 / 0.02],
  'C08-1': [+(0.25 * 0.1 * 58.5).toFixed(2)],
  'C08-4': [(0.3 * 100) / 2],
  'C18-1': [(100 * (21 - 19.2)) / (21 - 16)],
  'C18-3': [0.72 / 18 / (1.28 / 160)],
  'C19-3': [35 + 0.25 * 2],
  'C23-3': [11.7 / 58.5, (11.7 / 58.5 / 2) * 22.4],
  'C26-3': [(64 / 64) * 100],
}
for (let [id, values] of Object.entries(results)) {
  let nums = Q[id].key
    .replaceAll('−', '-')
    .match(/-?\d+\.?\d*/g)
    .map(Number)
  for (let n of values)
    assert(
      nums.some((v) => Math.abs(v - n) < 1e-7),
      id + ' ' + n,
    )
}
// 对题目参考答案里的配平方程式独立统计原子和净电荷。
function count(side) {
  let atoms = { charge: 0 }
  for (let spec of side.split(' + ')) {
    let token = spec.trim().replace(/[↑↓]/g, '').replace('(浓)', '').replace('(稀)', '')
    let coeff = +(token.match(/^\d+/)?.[0] || 1)
    token = token.replace(/^\d+/, '')
    token = token
      .replace(/([²³]?)(⁺|⁻)$/, (_, n, s) => {
        atoms.charge += coeff * ({ '²': 2, '³': 3 }[n] || 1) * (s === '⁺' ? 1 : -1)
        return ''
      })
      .replace(/[₀-₉]/g, (v) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(v))
    if (token === 'e') continue
    token = token.replace(/[\[\]]/g, '').replace(/\(([A-Za-z0-9]+)\)(\d+)/g, (_, s, n) => s.repeat(+n))
    assert(/^([A-Z][a-z]?\d*)+$/.test(token), token)
    for (let [, x, n] of token.matchAll(/([A-Z][a-z]?)(\d*)/g))
      atoms[x] = (atoms[x] || 0) + coeff * Number(n || 1)
  }
  return atoms
}
let reactions = 0
for (let q of all.filter((q) => q.l.s === 'C')) {
  for (let s of q.key.split(/[，。；^（]/)) {
    let eq = s.replace(/^[①②③ ]+/, '').replace(/—(加热|光照|通电)→/, '→')
    if (!eq.includes('→') || !eq.includes(' + ')) continue
    let [a, b] = eq.split('→')
    assert.deepEqual(count(a), count(b), q.id)
    reactions++
  }
}
assert(reactions >= 18)
console.log(
  'Verified',
  Object.keys(computed).length + Object.keys(results).length,
  'numeric checks and',
  reactions,
  'balanced equations. Core',
  core.length,
)

for (let s of ['P', 'C'])
  for (let n of [0, 1]) {
    const pattern = structures[s][n][1]
    for (let i = 0; i < 100; i++) {
      let ids = templateIDs(s, n)
      assert.equal(new Set(ids).size, pattern.length)
      assert(ids.every((id) => Q[id].l.s === s))
    }
  }
console.log('Passed 400 randomized paper assemblies')
