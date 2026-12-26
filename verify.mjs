// 运行 node verify.mjs。只读取成品数据，不需要浏览器或联网。
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
let raw = ['bank.js', 'samples.js', 'lab.js', 'support.js', 'app.js']
  .map((n) => readFileSync(new URL(n, import.meta.url), 'utf8'))
  .join('\n')
const { Q, L, days, bridges, labs, samples, structures, templateIDs } = runInNewContext(
  raw.split('window.onhashchange')[0] + '\n;({Q,L,days,bridges,labs,samples,structures,templateIDs})',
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
let core = []
for (let [title, c, p, bonus] of days) {
  const ids = (c + ' ' + p).split(' ')
  assert.equal(ids.length, 5)
  assert(labs[Q[ids[0]].l.lab] && labs[Q[ids[3]].l.lab])
  for (let id of ids.concat(bonus.split(' '))) assert(Q[id], title + ' ' + id)
  core.push(...ids)
}
assert.equal(new Set(core).size, 30)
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
