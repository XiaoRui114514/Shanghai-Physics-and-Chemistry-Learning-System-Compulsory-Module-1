const $ = (s) => document.querySelector(s),
  esc = (x) =>
    String(x ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
const key = 'sh-study-v1',
  fresh = () => ({
    v: 1,
    logs: {},
    errors: {},
    cards: {},
    done: {},
    draft: {},
    last: {},
    free: {},
    subject: 'C',
    theme: 'auto',
  })
let S = fresh()
try {
  S = JSON.parse(localStorage.getItem(key)) || S
} catch {}
function save() {
  try {
    window.scienceCloud?.assertOwner()
    localStorage.setItem(key, JSON.stringify(S))
    window.scienceSaved?.()
  } catch (error) {
    notice(error.name === 'Error' ? error.message : '此浏览器无法保存。请导出记录。')
  }
}
function notice(t) {
  $('#toast').textContent = t
  clearTimeout(window.toastTimer)
  window.toastTimer = setTimeout(() => ($('#toast').textContent = ''), 3500)
}
function btn(label, action, cl = '') {
  return '<button class="' + cl + '" onclick="' + esc(action) + '">' + label + '</button>'
}
const nav = (label, path, cl) => btn(label, "go('" + path + "')", cl)
function go(path) {
  if (location.hash.slice(1) == path) render()
  else location.hash = path
}
function guide(l) {
  return (
    '<h2>' +
    l.ask +
    '</h2><p>' +
    l.base +
    '</p>' +
    lessonDiagram(l.id) +
    '<div class="note">' +
    l.rule +
    '</div><h3>跟做一道 <small class="by">原创</small></h3><p>' +
    l.example +
    '</p><p class="muted">留意 · ' +
    l.pit +
    '</p>'
  )
}
function frame(t, b) {
  $('main').innerHTML = '<h1>' + t + '</h1>' + b
}
const icons = {
  home: 'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M8 15l3 3 5-5',
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  drill: 'M15 4l5 5M4 20l4-1L22 5l-4-4L4 15z M13 20h8',
  lab: 'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  memo: 'M3 11l8-8 10 10-8 8z M4 16l5 5M16 3l5 5',
  errors: 'M5 3h14v18l-7-4-7 4zM12 7v4m0 2v.2',
  settings: 'M3 6h4m4 0h10M3 18h10m4 0h4M7 4h4v4H7zM13 16h4v4h-4zM3 12h18',
  next: 'M4 12h16m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  go: 'M9 5l7 7-7 7',
  check: 'M4 12l5 5L20 6',
  clock: 'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2',
  repeat: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
}
function icon(x) {
  return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[x] + '"/></svg>'
}
function art(s) {
  let chem = s == 'C',
    h = '',
    dots = ''
  for (let i = 0; i < 60; i++)
    dots += circle(88 + ((i * 13) % 32), 115 + ((i * 19) % 11), 0.5 + (i % 3) / 4, '#777')
  if (chem) {
    for (let i = 0; i < 3; i++) {
      let x = i * 68
      h +=
        '<g transform="translate(' +
        x +
        ' ' +
        (i == 1 ? -10 : 3) +
        ')"><path d="M79 31V111a25 25 0 0 0 50 0V31" stroke-width="1.3" fill="url(#glassC)"/><ellipse cx="104" cy="31" rx="28" ry="6" fill="var(--paper)"/><ellipse cx="104" cy="31" rx="23" ry="3.4" opacity=".5"/><path d="M83 ' +
        (72 + i * 6) +
        'V110a21 21 0 0 0 42 0V' +
        (72 + i * 6) +
        'Z" stroke="none" fill="url(#fluid)" opacity="' +
        (0.38 + 0.24 * i) +
        '"/><ellipse cx="104" cy="' +
        (72 + i * 6) +
        '" rx="21" ry="4" opacity=".65" fill="var(--paper)"/>' +
        line(89, 43, 89, 106, 'stroke="white" stroke-width="3" opacity=".8"') +
        line(121, 46, 121, 105, 'opacity=".3"') +
        label(104, 164, ['Cl⁻', 'Br⁻', 'I⁻'][i]) +
        [50, 60, 70, 80, 90, 100].map((y) => line(113, y, 128, y, 'opacity=".45"')).join('') +
        '<g opacity=".5">' +
        dots +
        '</g></g>'
    }
  } else {
    h =
      arrow(60, 143, 303, 143) +
      arrow(60, 143, 60, 20) +
      rect(61, 101, 204, 41, 'url(#glassP)') +
      '<path d="M60 101L265 32V101Z" fill="url(#slants)" stroke="none"/>' +
      line(60, 101, 265, 32, 'stroke-width="2.6"') +
      line(265, 32, 265, 143, dash) +
      line(60, 101, 265, 101, dash) +
      circle(60, 101, 3.8) +
      circle(265, 32, 4) +
      label(42, 30, 'v') +
      label(42, 105, 'v₀') +
      label(302, 161, 't') +
      label(161, 128, 'v₀ t') +
      label(210, 88, '½ at²') +
      label(46, 158, 'O')
    for (let i = 1; i <= 4; i++) h += line(60 + i * 51, 143, 60 + i * 51, 148)
  }
  return (
    '<svg class="art" viewBox="0 0 340 180" aria-hidden="true"><defs><linearGradient id="glass' +
    s +
    '"><stop stop-color="#888" stop-opacity=".44"/><stop offset=".27" stop-color="#fff" stop-opacity=".3"/><stop offset=".7" stop-color="#aaa" stop-opacity=".09"/><stop offset="1" stop-color="#888" stop-opacity=".6"/></linearGradient>' +
    (chem
      ? '<linearGradient id="fluid" x2="0" y2="1"><stop stop-color="#ccc"/><stop offset="1" stop-color="#666"/></linearGradient>'
      : '<pattern id="slants" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" opacity=".65"/></pattern><marker id="arr" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker>') +
    '</defs>' +
    h +
    '</svg>'
  )
}
const names = { home: '刷题', book: '整册', drill: '练习', lab: '演示', memo: '记忆', errors: '错题' }
const now = () => Date.now(),
  dayMS = 86400000,
  dayKey = () => new Date(now() + 28800000).toISOString().slice(0, 10)
const tag = (l) => '<span class="tag">' + subject[l.s] + ' · ' + l.sec + '</span>'
const row = (t, small, action, lead = '') =>
  btn(lead + '<span class="grow">' + t + '<small>' + small + '</small></span>' + icon('go'), action, 'item')
const pathrow = (t, small, path, lead) => row(t, small, "go('" + path + "')", lead)
const seg = (xs, sel, fn) =>
  '<div class="seg">' + xs.map(([id, t]) => btn(t, fn(id), sel == id ? 'on' : '')).join('') + '</div>'
function toggleSub() {
  return seg(Object.entries(subject), S.subject, (id) => "S.subject='" + id + "';save();render()")
}
function change(k, v) {
  S[k] = v
  save()
  render()
}
function learnID(id) {
  return Q[id].l.id
}
function nextIn(ids) {
  return ids.find((id) => !S.logs[id]?.length) || ids[0]
}
function start(ids, how = '练习', from = 'drill', learn = false, skip = false) {
  if (!ids.length) return notice('没有匹配的题，请放宽筛选')
  let i = skip ? ids.indexOf(nextIn(ids)) : 0
  if (S.run && S.run.i < S.run.ids.length) {
    S.saved ??= {}
    S.saved[S.run.ids[S.run.i][0]] = S.run
  }
  S.run = { ids, how, from, i, learn, results: {} }
  save()
  step(i, true)
}
function step(i, first = false) {
  let r = S.run
  r.i = i
  save()
  if (i >= r.ids.length) return go('finish')
  let l = learnID(r.ids[i])
  S.last[Q[r.ids[i]].l.s] = r.ids[i]
  save()
  go(r.learn && (first || learnID(r.ids[i - 1]) !== l) ? 'learn/' + l + '/run' : 'q/' + r.ids[i])
}
function due(all = false) {
  let a = Object.keys(S.errors).filter((i) => S.errors[i].state != 2 && (all || S.errors[i].due <= now()))
  return a.sort((i, j) => S.errors[i].due - S.errors[j].due || S.errors[i].state - S.errors[j].state)
}
function dueCards() {
  return Object.keys(S.cards)
    .filter((id) => S.cards[id].due <= now())
    .sort((a, b) => S.cards[a].due - S.cards[b].due)
}
function basics(s) {
  return Object.values(Q).filter((q) => q.l.s == s && q.level === '基础')
}
function nextBasic(s, avoid, review = false) {
  const qs = basics(s),
    seen = qs.filter((q) => S.logs[q.id]?.length)
  const total = seen.reduce((n, q) => n + S.logs[q.id].length, 0)
  const rank = seen
    .map((q) => {
      const logs = S.logs[q.id],
        last = logs.at(-1)
      let streak = 0
      for (let i = logs.length - 1; i >= 0 && logs[i].ok === true && !unsure(logs[i]) && !logs[i].help; i--)
        streak++
      const gap = [2, 5, 12, 25, 50][Math.min(4, streak)]
      const since = seen.reduce((n, x) => n + S.logs[x.id].filter((a) => a.t > last.t).length, 0)
      const elapsed = (now() - last.t) / (streak ? dayMS * Math.min(14, 2 ** (streak - 1)) : 600000)
      return { id: q.id, score: Math.max(since / gap, elapsed) }
    })
    .filter((x) => x.id !== avoid)
    .sort((a, b) => b.score - a.score)
  let fresh = qs.filter((q) => !S.logs[q.id]?.length && q.id !== avoid)
  const prev = seen.sort((a, b) => S.logs[b.id].at(-1).t - S.logs[a.id].at(-1).t)[0]
  if (rank.length && (review || !fresh.length || (rank[0].score >= 1 && total % 2 === 0))) return rank[0].id
  return (fresh.find((q) => q.l !== prev?.l) || fresh[0] || qs[0]).id
}
function free(s, id) {
  S.free ??= {}
  id = id || S.free[s] || nextBasic(s)
  S.free[s] = id
  start([id], S.logs[id]?.length ? '基础回练' : '基础刷题', 'home')
}
function isFree() {
  return S.run?.from === 'home' && S.run.how.startsWith('基础')
}
function more() {
  const q = active(),
    s = q.l.s
  if (!marked) {
    const pool = basics(s),
      i = pool.findIndex((x) => x.id === q.id)
    return free(s, pool[(i + 1) % pool.length].id)
  }
  free(s, nextBasic(s, q.id))
}
function home() {
  let html =
    '<div class="titleline"><div><span class="tag">上海高一上　/　必修第一册</span><h1>基础刷题</h1></div>' +
    nav('上海卷依据 ' + icon('go'), 'sources', 'plain') +
    '</div><div class="grid cards">'
  for (let s of ['C', 'P']) {
    let id = S.free?.[s] || nextBasic(s),
      has = basics(s).some((q) => S.logs[q.id]?.length)
    html +=
      '<section class="box hero"><div class="between"><h2>' +
      subject[s] +
      '</h2><span class="tag">' +
      (S.free?.[s] ? '上次停在' : S.logs[id] ? '旧题回练' : '下一题') +
      ' · ' +
      id +
      '</span></div><button class="illustration" aria-label="刷' +
      subject[s] +
      '" onclick="free(&quot;' +
      s +
      '&quot;)">' +
      art(s) +
      '</button><div class="desc">' +
      Q[id].l.title +
      ' · ' +
      Q[id].kind +
      '</div>' +
      btn(
        (S.free?.[s] ? '继续' : '开始') + '刷' + subject[s] + icon('next'),
        "free('" + s + "')",
        'wide dark',
      ) +
      (has ? btn('只重温一道旧题', "free('" + s + "',nextBasic('" + s + "',null,true))", 'plain') : '') +
      '</section>'
  }
  html +=
    '</div><section class="box review"><h2>遇到不会的，再学这一类</h2><p>点「不会，学这一类」，看完例题，换一道独立做。答错或靠猜的题会更早出现。</p>' +
    pathrow('物理易错自查', '先说理由，再换题验证 · ' + checks.length + ' 个判断', 'book/check', icon('check')) +
    pathrow('自己选范围', '按章节、知识点或题型练习', 'drill', icon('drill'))
  for (let id of due().slice(0, 2))
    html += row('重做 ' + id, Q[id].l.title, "redo('" + id + "')", icon('repeat'))
  $('main').innerHTML =
    html +
    '</section><section class="box"><h2>基础会了，换个问法</h2><p>上海期末卷考法改编 · 全部原创。每题三问，可以只做前两问。</p>' +
    schoolRow('P') +
    schoolRow('C') +
    '</section>'
}
function weak() {
  let q = active()
  if (!marked && !$('#submit').hidden) {
    currentAnswer = $('#input')?.value?.trim() || (picked ? choices(q, picked) : '主动补学')
    reveal(false)
    record(false, '', '需要补学')
  }
  let el = $('#lesson')
  el.open = true
  el.scrollIntoView({ block: 'start' })
}
function detail(summary, body, open = false) {
  return '<details ' + (open ? 'open' : '') + '><summary>' + summary + '</summary>' + body + '</details>'
}
function learn(l, run, target) {
  const item = checkById.get(target)
  const focused = item && Q[item.ids[0]].l === l
  let ids = run ? S.run.ids : l.qs,
    i = run ? S.run.i : 0
  S.subject = l.s
  S.last[l.s] = focused ? target : ids[i]
  save()
  let a = tag(l) + '<h1>' + l.title + '</h1><section class="box">' + guide(l) + bridgesFor(l) + '</section>'
  if (focused) {
    $('main').innerHTML = a + '<section class="box"><h2>' + item.title + '</h2><p>' + item.ask + '</p>' +
      detail('核对理由', '<p>' + item.answer + '</p>') +
      btn('独立作答 · ' + target + icon('next'), "start(['" + target + "'],'易错自查','book')", 'wide dark') +
      nav('返回自查', 'book/check', 'wide') + '</section>'
    return
  }
  if (l.lab) a += lab(l.lab, l.id)
  a +=
    '<section class="box"><h2>合上讲解，试着回答</h2><p>' +
    l.cue +
    '</p>' +
    detail('核对回忆', '<p>' + esc(l.recall) + '</p>') +
    btn(
      '开始独立作答 ' + icon('next'),
      run ? "go('q/" + ids[i] + "')" : "start(L['" + l.id + "'].qs,'" + l.title + "','book')",
      'wide dark',
    ) +
    '</section>'
  if (!run) a += listQ(ids, 'book')
  $('main').innerHTML = a
}
function listQ(ids, from) {
  return (
    '<section class="box">' +
    ids
      .map((id) => {
        let q = Q[id]
        return row(
          id + '　' + q.kind + ' · ' + q.level,
          q.prompt.slice(0, 45) + (q.prompt.length > 45 ? '…' : ''),
          "start(['" + id + "'],'专项','" + from + "')",
          S.logs[id] ? icon('check') : '',
        )
      })
      .join('') +
    '</section>'
  )
}
function book(selfCheck) {
  if (selfCheck) {
    S.subject = 'P'
    save()
  }
  let s = S.subject,
    a = selfCheck ? nav(icon('back') + '整册学习', 'book', 'plain back') : toggleSub(),
    i = S.last[s]
  if (!selfCheck && s === 'P')
    a += nav('易错自查 ' + icon('go'), 'book/check', 'plain check-link')
  if (i && !selfCheck)
    a +=
      '<section class="box">' +
      row('继续 · ' + Q[i].l.title, '上次位置 ' + i, "resume('" + i + "')", icon('repeat')) +
      '</section>'
  a += selfCheck
    ? '<p class="muted">先用自己的话回答，再展开核对。说不清就看讲解，能解释了就试一道题。</p>'
    : '<p class="muted">按沪科技版目录分章。点知识点看讲解、带做和同类练习。</p>'
  a += '<input id="search" type="search" aria-label="搜索知识点" placeholder="搜索知识点、题干或公式" oninput="' +
    (selfCheck ? 'filterChecks' : 'filterBook') + '(this.value)">'
  a += '<div id="library"></div>'
  frame(selfCheck ? '物理易错自查' : '整册学习', a)
  if (selfCheck) filterChecks('')
  else filterBook('')
}
function resume(i) {
  let r = S.run,
    prior = S.saved?.[i[0]]
  if (r?.ids[r.i] == i) go('q/' + i)
  else if (prior?.ids[prior.i] == i) {
    if (r?.ids[r.i]) S.saved[r.ids[r.i][0]] = r
    S.run = prior
    save()
    go('q/' + i)
  } else start(Q[i].l.qs.slice(Q[i].l.qs.indexOf(i)), '继续', 'book')
}
function filterBook(v) {
  let s = S.subject
  $('#library').innerHTML =
    chapters[s]
      .map((t, i) => {
        let ls = Object.values(L)
          .filter(
            (l) =>
              l.s == s &&
              l.ch == i + 1 &&
              [l.title, l.model, l.base, l.rule, l.ask, l.example, l.pit, l.cue, l.recall,
                ...l.qs.map((j) => Q[j].prompt + ' ' + (checkById.get(j)?.title || ''))]
                .join(' ')
                .toLowerCase()
                .includes(v.trim().toLowerCase()),
          )
          .sort((a, b) => a.sec.localeCompare(b.sec))
        return ls.length
          ? '<section class="box"><h2>' +
              (i + 1) +
              '　' +
              t +
              '</h2>' +
              ls
                .map((l) =>
                  pathrow(l.title, l.sec + ' · ' + l.model + ' · ' + l.qs.length + ' 题', 'learn/' + l.id),
                )
                .join('') +
              '</section>'
          : ''
      })
      .join('') || '<p>没有匹配的知识点。可试试“加速度”或“氯”。</p>'
}
function library() {
  let s = S.subject
  frame(
    '交互演示',
    toggleSub() +
      '<section class="box">' +
      Object.entries(labs)
        .filter(([k, v]) => v[1][0] == s)
        .map(([k, v]) => pathrow(v[0], L[v[1]].title, 'lab/' + k, icon('lab')))
        .join('') +
      '</section>',
  )
}
function recite(ids) {
  S.rec = { ids, i: 0 }
  save()
  go('recall')
}
function recall(l) {
  let pair = blank[l.id]
  frame(
    '主动回忆',
    tag(l) +
      '<section class="box"><small>' +
      (S.rec.i + 1) +
      ' / ' +
      S.rec.ids.length +
      '　' +
      l.title +
      '</small><h2>' +
      (pair ? pair[0] + '<small>' + l.cue + '</small>' : l.cue) +
      '</h2><textarea placeholder="先默写，也可以在纸上写"></textarea>' +
      btn('显示答案', "$('#reveal').hidden=false;this.hidden=true", 'wide dark') +
      '<div hidden id="reveal"><p class="note">' +
      (pair ? pair[1] + '<br>' : '') +
      esc(l.recall) +
      '</p>' +
      detail('为什么？', guide(l)) +
      '<p>这次记住了吗？</p><div class="row">' +
      ['忘了', '有点犹豫', '会了'].map((t, i) => btn(t, 'rate(' + i + ')', i == 2 ? 'dark' : '')).join('') +
      '</div></div></section>',
  )
}
function rate(i) {
  let r = S.rec,
    id = r.ids[r.i++],
    n = i == 2 ? (S.cards[id]?.n || 0) + 1 : 0
  S.cards[id] = { n, due: now() + (i == 0 ? 600000 : i == 1 ? 3600000 : Math.min(5, 2 ** (n - 1)) * dayMS) }
  save()
  if (r.i == r.ids.length) {
    go('memo')
    notice('已记录 · 忘记的 10 分钟后再练，会了的明天或更晚再看')
  } else render()
}
function memo() {
  let ids = Object.keys(L).filter((k) => k[0] == S.subject),
    d = dueCards().filter((i) => ids.includes(i))
  let picks = [...new Set([...d, ...ids.filter((k) => !S.cards[k])])].slice(0, 4)
  frame(
    '记忆卡',
    toggleSub() +
      '<p>先默写再核对。忘了隔 10 分钟，犹豫隔 1 小时，会了隔 1、2、4、5 天。</p>' +
      (picks.length
        ? btn(
            '开始 ' + picks.length + ' 张 ' + icon('next'),
            'recite(' + JSON.stringify(picks) + ')',
            'dark',
          )
        : '<p>这科目前没有到期卡，可点选复习。</p>') +
      '<section class="box">' +
      ids
        .map((i) =>
          row(
            L[i].title,
            S.cards[i] ? (d.includes(i) ? '到期 · 建议再练' : '下次 ' + stamp(S.cards[i].due)) : L[i].cue,
            "recite(['" + i + "'])",
          ),
        )
        .join('') +
      '</section>',
  )
}
function select(id, label, opts) {
  return (
    '<label>' +
    label +
    '<select id="' +
    id +
    '" onchange="matchQuestions()">' +
    opts.map(([v, t]) => '<option value="' + v + '">' + t + '</option>').join('') +
    '</select></label>'
  )
}
const all = [['', '不限']],
  unique = (a) => [...new Set(a)].map((i) => [i, i]),
  questions = (s) => Object.values(Q).filter((q) => q.l.s == s)
function shuffle(a) {
  let b = a.slice()
  for (let i = b.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}
function drill() {
  let s = S.subject,
    qs = questions(s),
    ls = Object.values(L).filter((l) => l.s == s),
    r = S.run
  let html = toggleSub() + '<section class="box"><h2>直接练习</h2>'
  if (r && r.i < r.ids.length && r.ids[r.i][0] == s)
    html += pathrow(
      '继续上次 · ' + r.how,
      r.i + 1 + ' / ' + r.ids.length,
      'q/' + r.ids[r.i],
      icon('repeat'),
    )
  html +=
    schoolRow(s) +
    row(
      '考前精选 · 5 题',
      s == 'P' ? '读图、刹车、受力、实验、示重' : '离子书写、检验、氧化还原、换算、证据',
      'featured()',
      icon('drill'),
    ) +
    row(
      '上海卷结构短练 · 随机',
      s == 'P'
        ? '参照闵行的作图、实验与综合，加入行知式多选'
        : '参照宜川可见题组 · 基础判断 → 符号与换算 → 流程与实验',
      'paper()',
      icon('book'),
    ) +
    '<small>按可读题组的顺序缩编，全部为原创，立即订正。不复刻整卷题数、分值或超册内容。</small></section>'
  html += templatePractice(s)
  let types = unique(qs.map((q) => q.kind))
  html +=
    '<section class="box"><h2>专项与自组卷</h2><div class="fields">' +
    select('ch', '章节', all.concat(chapters[s].map((t, i) => [i + 1, t]))) +
    select('model', '典型模型', all.concat(unique(ls.map((l) => l.model)))) +
    select('topic', '知识点', all.concat(ls.map((l) => [l.id, l.title]))) +
    select('kind', '题型', all.concat(types)) +
    select(
      'level',
      '难度',
      all.concat([
        ['基础', '基础'],
        ['中档', '中档'],
      ]),
    ) +
    '<label>数量<input id="num" type="number" min="1" max="200" value="5" oninput="matchQuestions()"></label></div><p id="count"></p>' +
    btn('随机组卷', 'custom()', 'wide dark') +
    '</section><div id="hits"></div>'
  frame('专项练习', html)
  matchQuestions()
}
function matchQuestions() {
  let ids = questions(S.subject)
    .filter((q) =>
      ['ch', 'model', 'topic', 'kind', 'level'].every(
        (x, i) => !$('#' + x).value || $('#' + x).value == [q.l.ch, q.l.model, q.l.id, q.kind, q.level][i],
      ),
    )
    .map((q) => q.id)
  $('#count').textContent = ids.length
    ? '共 ' + ids.length + ' 道原创题 · 抽取 ' + Math.min(ids.length, amount()) + ' 道，不重复'
    : '没有同时符合的题目，请减少筛选条件。'
  $('#hits').innerHTML = ids.length ? listQ(ids, 'drill') : ''
  return ids
}
function amount() {
  return Math.max(1, Math.floor(+$('#num').value || 1))
}
function custom() {
  start(shuffle(matchQuestions()).slice(0, amount()), '自组卷')
}
function featured() {
  start(
    (S.subject == 'P' ? 'P01-1 P03-1 P07-1 P14-1 P15-3' : 'C02-2 C01-3 C03-2 C06-2 C05-3').split(' '),
    '考前精选',
  )
}
function paper() {
  let s = S.subject,
    ids = []
  let groups =
    s == 'P'
      ? [
          ['选择', 2],
          ['多选', 1],
          ['填空', 2],
          ['实验', 1],
          ['作图', 1, ['P07', 'P09', 'P20']],
          ['综合', 1, ['P15', 'P03', 'P13', 'P05']],
        ]
      : [
          ['选择', 2],
          ['填空', 1],
          ['方程式', 2],
          ['计算', 1],
          ['综合', 1, ['C05', 'C02', 'C17']],
          ['实验', 2],
        ]
  for (let [t, n, ls] of groups)
    ids.push(
      ...shuffle(questions(s).filter((q) => q.kind == t && (!ls || ls.includes(q.l.id))))
        .slice(0, n)
        .map((q) => q.id),
    )
  start(ids, '上海卷结构短练')
}
const stamp = (t) =>
  new Date(t).toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
const choices = (q, k) => [...k].map((c) => c + '　' + q.opts[c.charCodeAt() - 65]).join(' / ')
const correct = (q) => (q.opts.length ? choices(q, q.key) : q.key.replace(/^#/, '').split('^').join('<br>'))
const split = (x) =>
  x
    .split('^')
    .map((t) => '<p>' + t + '</p>')
    .join('')
function hintStep(el) {
  helped = true
  el.hidden = true
  el.nextElementSibling.hidden = false
}
function supplement(l) {
  return detail(
    '补基础 · ' + l.title,
    guide(l) +
      bridgesFor(l) +
      (l.lab
        ? btn('打开演示', "openHelp('" + l.lab + "',this,'" + l.id + "')") + '<div class="inline"></div>'
        : ''),
  )
}
function openHelp(k, el, id) {
  stopLab()
  el.nextElementSibling.innerHTML = el.nextElementSibling.innerHTML ? '' : lab(k, id)
  draw()
}
function solve(q) {
  return (
    '<div class="answer"><h3>参考答案</h3><div class="note">' +
    correct(q) +
    '</div>' +
    scheme(q.id) +
    (school[q.id]
      ? '<small>原创变式 · 参考' +
        school[q.id][0] +
        '期末题组 ' +
        school[q.id][1] +
        ' 的考法 · ' +
        school[q.id][2] +
        '</small>'
      : '') +
    '<h3>抓条件</h3><p>' +
    q.hint +
    '</p><h3>第一步</h3><p>' +
    q.idea +
    '</p><h3>' +
    (q.key.includes('^') ? '按小问核对' : '完整过程') +
    '</h3>' +
    split(q.why) +
    '<p class="muted">易错 · ' +
    q.trap +
    '</p>' +
    detail('换个问法怎么认？', '<p>' + q.l.rule + '</p><p>' + q.l.pit + '</p>') +
    (q.calc ? detail('fx-991CN CW · 按键辅助', casio(q.calc)) : '') +
    '</div>'
  )
}
function casio(expr = '') {
  return (
    '<p>按 HOME（小房子）→ 方向键选「计算」→ OK。需要小数可按设置键（菜单图标） → 计算设置 → 输入/输出 → 数学输入/小数输出。三角函数先在「计算设置 → 角度单位」选「度(D)」。</p><div class="note">' +
    expr +
    '</div><p>按上方所示输入算式，用 EXE 执行。先检查正负、数量级和单位。考试是否允许用机以本校要求为准。</p><a href="https://www.casio.com/content/dam/casio/global/support/manuals/calculators/pdf/004-zh-cn/f/fx-991CNCW_999CNCW_CN.pdf" target="_blank" rel="noreferrer">卡西欧官方说明书 · 第 7–8 页、第 18–21 页及基本计算</a>'
  )
}
function hist(id) {
  let logs = S.logs[id] || []
  return detail(
    '上次怎么答的 · ' + logs.length + ' 次记录',
    logs
      .slice()
      .reverse()
      .map(
        (x) =>
          '<article><small>' +
          stamp(x.t) +
          '　' +
          outcome(x) +
          (Object.hasOwn(Q, x.forId) && peers(x.forId).includes(id) ? ' · 验证 ' + x.forId : '') +
          (x.part ? ' · ' + esc(x.part) : '') +
          '</small><p class="keep">' +
          esc(x.a) +
          '</p>' +
          (x.reason ? '<p>记录的原因 · ' + esc(x.reason) + '</p>' : '') +
          '</article>',
      )
      .join(''),
  )
}
function quiz(id, source) {
  let q = Q[id],
    r = S.run
  // 换题是旁路，保留原题组的进度、作答和下一题。
  if (Object.hasOwn(Q, source) && peers(source).includes(id)) {
    trial = { id, source }
  } else if (!r || r.ids[r.i] !== id) {
    S.run = r = { ids: [id], how: '单题练习', i: 0, results: {}, from: 'drill' }
  }
  S.subject = q.l.s
  if (!trial) S.last[q.l.s] = id
  save()
  let auto = q.opts.length || q.key.startsWith('#'),
    e = S.errors[id]
  let html = trial
    ? '<div class="between"><span class="tag">换题验证 · 来自 ' + source + '</span>' + returnToSource() + '</div>'
    : '<div class="between"><span class="tag">' + r.how + '　' + (r.i + 1) + ' / ' + r.ids.length +
      '</span>' + btn('跳过', 'step(S.run.i+1)', 'plain') +
      '</div><progress max="' + r.ids.length + '" value="' + r.i + '"></progress>'
  if (!trial && isFree())
    html =
      '<div class="between"><span class="tag">' +
      r.how +
      '</span>' +
      btn('换一题', 'more()', 'plain') +
      '</div>'
  html +=
    '<section class="box"><small>' +
    id +
    '　' +
    subject[q.l.s] +
    ' · ' +
    q.kind +
    ' · ' +
    q.level +
    ' · 原创</small><h2 class="prompt">' +
    q.prompt +
    '</h2>' +
    reading(q.id)
  if (q.opts.length)
    html +=
      (q.kind == '多选' ? '<small>多选题 · 选出所有正确项，再点一次可取消。</small>' : '') +
      '<div id="opts">' +
      q.opts
        .map((v, i) => btn('<b>' + String.fromCharCode(65 + i) + '</b>' + v, 'pick(' + i + ')', 'option'))
        .join('') +
      '</div>'
  else
    html +=
      '<textarea id="input" ' + (auto ? 'class="numeric" rows="1" aria-label="数字答案" ' : 'aria-label="我的答案" ') + 'oninput="S.draft[active().id]=this.value;save()" placeholder="' +
      (auto ? '只填数字，单位见题干' : '写下你的答案或关键式，也可先在纸上完成。') +
      '">' +
      esc(S.draft[id]) +
      '</textarea>'
  html +=
    '<div id="submit">' +
    btn(auto ? '提交并核对' : '查看解析并自评', 'submitQ()', 'wide dark') +
    (auto ? '' : btn('已在纸上完成', 'submitQ(true)', 'wide')) +
    '</div><div id="feedback"></div>'
  html +=
    '<div id="hints">' +
    btn('不会，学这一类', 'weak()', 'wide') +
    btn('提示 1 · 关键条件', 'hintStep(this)', 'wide') +
    '<div hidden><p>' +
    q.hint +
    '</p>' +
    btn('提示 2 · 破题思路', 'hintStep(this)', 'wide') +
    '<div hidden><p>' +
    q.idea +
    '</p>' +
    btn('还不会，展开完整解答', 'giveUp()') +
    '</div></div></div>'
  html +=
    '<details id="lesson" ontoggle="if(this.open && !marked) helped=true"><summary>补基础 · ' +
    q.l.title +
    '</summary>' +
    guide(q.l) +
    bridgesFor(q.l) +
    (q.l.lab ? btn('打开演示', "openHelp('" + q.l.lab + "',this,'" + q.l.id + "')") + '<div></div>' : '') +
    '<div id="transfer">' + checkpoint(id) + practiceButton(id, 'wide dark') + '</div>' +
    btn('重做原题', 'render()', 'wide') +
    '</details>' +
    (e ? hist(id) : '') +
    '</section><section id="sol"></section><section id="after"></section>'
  $('main').innerHTML = html
}
const active = () => Q[trial?.id || S.run.ids[S.run.i]]
let picked = '',
  currentAnswer = '',
  trial = null,
  helped = false,
  marked = false
function pick(i) {
  let c = String.fromCharCode(65 + i)
  picked =
    active().kind == '多选'
      ? picked.includes(c)
        ? picked.replace(c, '')
        : [...picked, c].sort().join('')
      : c
  document.querySelectorAll('.option').forEach((b, j) => {
    let selected = picked.includes(String.fromCharCode(65 + j))
    b.classList.toggle('selected', selected)
    b.setAttribute('aria-pressed', selected)
  })
}
function giveUp() {
  currentAnswer = $('#input')?.value?.trim() || (picked ? choices(active(), picked) : '未作答，查看了解析')
  reveal(false)
  record(false, '', '提示后仍不会')
}
function submitQ(paper = false) {
  let q = active(),
    num = q.key.startsWith('#')
  if (q.opts.length && !picked) return notice('先选一个答案，或尝试两步提示')
  let a = q.opts.length ? choices(q, picked) : $('#input').value.trim()
  if (!a && !paper) return notice('先写答案，或用提示继续')
  currentAnswer = a || '纸上作答，未录入原文'
  if (num) {
    let v = a.normalize('NFKC').replace('−', '-').trim()
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(v)) return notice('请只输入数字，不带单位')
    let ok = Math.abs(Number(v) - Number(q.key.slice(1))) < 1e-8
    reveal(ok)
    record(ok)
  } else if (q.opts.length) {
    let ok = picked == q.key
    reveal(ok)
    record(ok)
  } else reveal(null)
}
function reveal(ok) {
  let q = active()
  $('#submit').hidden = $('#hints').hidden = true
  document.querySelectorAll('.option,#input').forEach((x) => (x.disabled = true))
  $('#feedback').innerHTML =
    '<h3>' + (ok === true ? '答对了' : ok === false ? '已加入错题本' : '对照参考答案，在下方自评') + '</h3>'
  $('#sol').innerHTML = '<div class="box">' + solve(q) + '</div>'
  if (ok === null)
    $('#after').innerHTML =
      '<div class="box"><h2>自评这道题</h2><p>按关键步骤核对。若只错一问，在下方选出。</p>' +
      btn('我做对了', 'record(true)', 'dark') +
      btn('整题标错', 'record(false)') +
      (q.key.includes('^')
        ? q.key
            .split('^')
            .map((_, i) => btn('第 ' + (i + 1) + ' 问错', 'record(false,"第 ' + (i + 1) + ' 问")'))
            .join('')
        : '') +
      btn('靠猜，加入错题本', 'record(null)') +
      '</div>'
  $('#feedback').scrollIntoView({ block: 'start' })
}
function record(ok, part = '', reason = '') {
  if (marked) return
  marked = true
  let q = active(),
    i = q.id,
    l = q.l.id,
    t = now()
  let x = { t, a: currentAnswer, ok, part, reason: reason || (ok === null ? '靠猜或不确定' : '') }
  if (!q.opts.length && !q.key.startsWith('#') && !reason) x.selfRated = true
  if (trial) x.forId = trial.source
  if (helped) x.help = true
  ;(S.logs[i] ??= []).push(x)
  if (S.free?.[q.l.s] === i) delete S.free[q.l.s]
  if (!trial || verifiesNext()) S.run.results[i] = ok
  delete S.draft[i]
  if (!S.cards[l] || ok !== true) S.cards[l] = { due: t + 600000, n: 0 }
  if (ok !== true) S.errors[i] = { state: ok === null ? 1 : 0, due: t + 600000 }
  else if (S.errors[i] && S.errors[i].state != 2) S.errors[i] = { state: 1, due: t + dayMS }
  save()
  postAnswer()
  if (x.selfRated && (trial || !ok)) $('#feedback').scrollIntoView({ block: 'start' })
}
function guess() {
  let id = active().id,
    x = S.logs[id].at(-1)
  x.reason = '靠猜或不确定'
  x.guess = true
  if (!trial || verifiesNext()) S.run.results[id] = null
  S.errors[id] = { state: 1, due: now() + 600000 }
  S.cards[learnID(id)] = { n: 0, due: now() + 600000 }
  save()
  postAnswer()
}
function reason(t) {
  const x = S.logs[active().id].at(-1)
  if (t === '靠猜或不确定' && x.ok && !x.guess) return guess()
  x.reason = t
  save()
}
function changeState(i, v) {
  S.errors[i] = { state: v, due: now() + (v == 1 ? dayMS : v == 0 ? 600000 : 0) }
  save()
  if ($('#after') && marked) postAnswer()
  else render()
}
function stateButtons(i) {
  return (
    '<div class="state">' +
    ['仍不会', '明天再练', '已掌握']
      .map((t, v) => btn(t, "changeState('" + i + "'," + v + ')', S.errors[i].state == v ? 'dark' : ''))
      .join('') +
    '</div>'
  )
}
function verifiesNext() {
  const r = S.run
  return trial && r && r.ids[r.i] === trial.source && Object.hasOwn(r.results, trial.source) &&
    r.ids[r.i + 1] === trial.id
}
function groupButton() {
  const r = S.run
  if (!r || r.ids.length < 2 || r.ids[r.i]?.[0] !== S.subject) return ''
  let i = r.i
  while (i < r.ids.length && Object.hasOwn(r.results, r.ids[i])) i++
  return btn(i === r.ids.length ? '回顾原题组' : '继续原题组 · 第 ' + (i + 1) + ' 题',
    'step(' + i + ')', 'wide dark')
}
function nextActions(q) {
  if (trial) {
    const id = trial.source
    return (S.errors[id] ? nav('回看原错题 · ' + id, 'error/' + id, 'wide') :
      nav('重做原题 · ' + id, 'q/' + id, 'wide')) +
      (groupButton() || btn('继续刷' + subject[q.l.s], "free('" + q.l.s + "',nextBasic('" + q.l.s + "','" + q.id + "'))", 'wide dark'))
  }
  if (isFree())
    return btn('下一题 ' + icon('next'), 'more()', 'wide dark') + nav('先停在这里', 'home', 'wide')
  return btn(S.run.i + 1 === S.run.ids.length ? '完成本组' : '下一题 ' + icon('next'),
    'step(S.run.i+1)', 'wide dark')
}
function postAnswer() {
  let q = active(),
    id = q.id,
    x = S.logs[id].at(-1),
    e = S.errors[id]
  const needsWork = !x.ok || unsure(x)
  $('#transfer').innerHTML = checkpoint(id) + practiceButton(id, 'wide dark')
  const feedback = $('#feedback')
  feedback.innerHTML =
    '<h3>' + (trial ? '验证 ' + trial.source + ' · ' : '') + outcome(x) +
    (needsWork ? ' · 已收录错题' : '') + '</h3>' +
    (needsWork ? diagnosis(q, x) + btn('学这一类 · ' + q.l.model, 'weak()', 'wide dark') : '') +
    (verifiesNext() ? '<small>本题也是原题组的下一题，已计入本组。</small>' : '') +
    (trial ? '<p>' + (needsWork || x.help
      ? '先把判断依据讲清，再独立试一次。'
      : '这次能说出为什么吗？回看原题，确认能独立写出第一步再标记掌握。') + '</p>' +
      returnToSource() : '')
  $('#after').innerHTML =
    '<div class="box">' +
    (x.selfRated && !trial && x.ok ? '<h3>已记录 · ' + outcome(x) + '</h3>' : '') +
    (x.ok && !unsure(x) ? btn('猜对了，加入错题本', 'guess()', 'wide') : '') +
    (e
      ? '<h3>错题本 · ' +
        esc(x.part || id) +
        '</h3><p>可能的原因，按你的实际情况选择或改写。</p><div class="chips">' +
        [q.trap, '审题遗漏', '计算或符号错误', '靠猜或不确定']
          .map((t) => btn(t, "reason(" + JSON.stringify(t) + ");postAnswer()"))
          .join('') +
        '</div><textarea aria-label="错因" placeholder="填写自己的错因" oninput="reason(this.value)">' +
        esc(x.reason) +
        '</textarea>' +
        stateButtons(id)
      : '') +
    (e || checkById.has(id) ? practiceButton(id) : '') +
    nextActions(q) +
    '</div>'
}
function finish() {
  let r = S.run
  frame(
    '本组回顾',
    '<section class="box"><h2>' +
      r.how +
      '</h2>' +
      r.ids
        .map((i) =>
          pathrow(
            i + ' · ' + Q[i].l.title,
            i in r.results
              ? r.results[i] === true
                ? '已答对'
                : r.results[i] === false
                  ? '已收录错题'
                  : '需要复练'
              : '这次跳过',
            S.errors[i] ? 'error/' + i : 'learn/' + learnID(i),
          ),
        )
        .join('') +
      btn('再做这组', 'S.run.results={};step(0,true)', 'wide') +
      nav('返回' + (names[r.from] || '刷题'), r.from, 'wide dark') +
      '</section>',
  )
}
function redo(id) {
  start([id], '遮答案重做', 'errors')
}
function similar(id) {
  go('q/' + practiceTarget(id) + '/' + id)
}
function returnToSource() {
  const id = trial.source
  return S.errors[id] ? nav('回看原错题', 'error/' + id, 'plain') : nav('返回原题', 'q/' + id, 'plain')
}
let showKnown = false
function errors() {
  let s = S.subject,
    ids = Object.keys(S.errors)
      .filter((i) => i[0] == s && (S.errors[i].state == 2) == showKnown)
      .sort((a, b) => S.errors[a].due - S.errors[b].due)
  frame(
    '错题本',
    toggleSub() +
      ' ' +
      seg(
        [
          [0, '待复练'],
          [1, '已掌握'],
        ],
        +showKnown,
        (i) => 'showKnown=' + !!i + ';render()',
      ) +
      '<section class="box">' +
      (ids.length
        ? ids
            .map((i) =>
              pathrow(
                i + ' · ' + Q[i].l.title,
                (showKnown
                  ? '已掌握'
                  : S.errors[i].due <= now()
                    ? '到期'
                    : '下次 ' + stamp(S.errors[i].due)) +
                  ' · ' +
                  S.logs[i].length +
                  ' 次尝试',
                'error/' + i,
              ),
            )
            .join('')
        : '<p>这里暂无' +
          (showKnown ? '已掌握的题。' : '错题。客观题答错会自动收录，纸上题请在解析后自评。') +
          '</p>') +
      '</section><small>同一题只保留一条，历次答案都在题内。待复练的题会在首页优先出现。</small>',
  )
}
function errorView(i) {
  let q = Q[i]
  frame(
    q.l.title,
    '<section class="box"><small>' +
      subject[i[0]] +
      ' · ' +
      i +
      ' · ' +
      q.kind +
      ' · 原创</small><p>' +
      q.prompt +
      '</p>' +
      reading(q.id) +
      q.opts.map((x, j) => '<p>' + String.fromCharCode(65 + j) + '　' + x + '</p>').join('') +
      btn('遮住答案重做', 'redo("' + i + '")', 'wide dark') +
      evidence(i) +
      hist(i) +
      detail('核对正确答案和关键解析', solve(q)) +
      supplement(q.l) +
      checkpoint(i) +
      practiceButton(i) +
      stateButtons(i) +
      '<small>选“仍不会”可恢复已掌握的题，10 分钟后到期。</small>' +
      groupButton() + '</section>',
  )
}
function exportData() {
  let blob = new Blob([JSON.stringify(S)], { type: 'application/json' }),
    a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = '理化记录-' + dayKey() + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
function validate(d) {
  const obj = (x) => x && typeof x == 'object' && !Array.isArray(x)
  let check = (c) => {
    if (!c) throw Error('记录格式或题号不匹配')
  }
  check(
    obj(d) && d.v === 1 && ['auto', 'dark', 'light'].includes(d.theme) && ['C', 'P'].includes(d.subject),
  )
  let a = fresh()
  for (let s of ['C', 'P'])
    if (typeof d.free?.[s] === 'string' && basics(s).some((q) => q.id === d.free[s])) a.free[s] = d.free[s]
  for (let k of ['subject', 'theme']) a[k] = d[k]
  for (let k of ['draft', 'errors', 'logs', 'cards']) {
    check(obj(d[k]))
    for (let [i, x] of Object.entries(d[k])) {
      check(Object.hasOwn(k == 'cards' ? L : Q, i))
      if (k == 'draft') check(typeof x == 'string')
      else if (k == 'logs')
        check(
          Array.isArray(x) &&
            x.length &&
            x.every(
              (y) =>
                Number.isFinite(y.t) &&
                [true, false, null].includes(y.ok) &&
                [y.a, y.part, y.reason].every((v) => typeof v == 'string'),
            ),
        )
      else
        check(
          Number.isFinite(x.due) && (k == 'cards' ? Number.isInteger(x.n) : [0, 1, 2].includes(x.state)),
        )
      a[k][i] = x
    }
  }
  for (let i in a.errors) check(!!a.logs[i])
  for (let s of ['C', 'P']) if (Object.hasOwn(Q, d.last?.[s])) a.last[s] = d.last[s]
  if (obj(d.saved)) {
    a.saved = {}
    for (const s of ['P', 'C'])
      if (d.saved[s]) a.saved[s] = validate({ ...d, run: d.saved[s], saved: null }).run
  }
  if (d.run) {
    let { ids, i, how, from, learn, results } = d.run
    check(
      Array.isArray(ids) &&
        ids.length &&
        ids.length <= Object.keys(Q).length &&
        ids.every((id) => typeof id == 'string' && Object.hasOwn(Q, id)) &&
        Number.isInteger(i) &&
        i >= 0 &&
        i <= ids.length &&
        Object.hasOwn(names, from) &&
        typeof how == 'string' &&
        !/[<>"'&]/.test(how) &&
        obj(results),
    )
    a.run = { ids, i, how, from, learn: !!learn, results }
  }
  return a
}
async function importData(f) {
  if (!f) return
  try {
    if (f.size > 6000000) throw Error('备份超过 6 MB')
    let a = validate(JSON.parse(await f.text()))
    if (
      !confirm(
        '将用备份替换本机学习记录，含 ' +
          Object.keys(a.errors).length +
          ' 道错题。原记录请先导出。继续吗？',
      )
    )
      return
    window.scienceCloud?.assertOwner()
    localStorage.setItem(key, JSON.stringify(a))
    S = a
    window.scienceSaved?.()
    go('home')
    notice('已恢复学习记录')
  } catch (e) {
    notice('导入失败，原记录保留。请检查备份文件。')
  }
}
function settings() {
  frame(
    '偏好与记录',
    '<section class="box"><h2>外观</h2>' +
      seg(
        [
          ['auto', '跟随系统'],
          ['light', '浅色'],
          ['dark', '深色'],
        ],
        S.theme,
        (i) => "change('theme','" + i + "')",
      ) +
      '</section><section class="box"><h2>在设备之间接力</h2><p>' + (window.scienceCloud ? '顶栏账号可登录、注册或恢复。登录后同步作答、错题和记忆卡，草稿和当前题组只留在本机。' : '当前使用本机记录。') + '换手机或清除浏览数据前，先导出 JSON 到自己的文件夹。另一设备在这里导入，将替换本地记录。请勿把备份上传到公开仓库。</p>' +
      btn('导出记录', 'exportData()', 'dark') +
      btn('导入备份', "$('#file').click()") +
      '<input id="file" type="file" accept=".json,application/json" hidden onchange="importData(this.files[0]);this.value=\'\'"></section><section class="box">' +
      pathrow('考情、教材和节奏', '样本口径 · 版本', 'sources') +
      detail('CASIO fx-991CN CW', casio('例如 11÷44×2×6.02，执行后显示 3.01。')) +
      '</section>',
  )
}
function sources() {
  let h =
    '<section class="box"><h2>自由刷题</h2><p>基础题先试答。卡住再补学，之后回到原题或用同类题检验。系统同时参考做过的题数和经过的时间安排回练，答错或靠猜的题优先。</p></section>'
  let keys = {
    P: [
      '加速度',
      '电梯或升降机',
      '弹簧或橡皮筋',
      '斜面',
      '传感器、DIS 或光电门',
      '伽利略或自由落体',
      '平抛或圆周运动',
    ],
    C: [
      '电子式或结构示意图',
      '离子方程式',
      '氧化剂、还原剂、电子转移或转移电子',
      '氯气、氯水或 Cl₂',
      '溴或碘',
      '物质的量、摩尔或标准状况',
      '沉淀、颜色、变色或褪色',
      '二氧化硫或 SO₂',
    ],
  }
  h +=
    '<section class="box"><h2>样本能说明什么</h2><p>组卷在线公开题目列表，限定上海、高一上和期末，按卷号、学校或区、学年和卷别归并，核对题干、可见分问及来源字段。剔除题目出处地区、学期或卷号冲突项，仅保留至少 4 组且为 2023–24 学年及以后的样本。题组指平台一个顶层题号，含其分问。校名沿用平台标注，未获学校盖章确认。</p><p>以下统计在同卷的可读题干或分问文字里查找所列词，去空白，忽略英文大小写，组内任一词命中即算一次，每卷每行至多一次。图中未转录的文字不计，样本不保证整卷或完整分值可见，漏检和仅作背景的命中均可能。只作选题线索，不代表必考、分数或概率。原创题不参与。</p></section>'
  h +=
    '<section class="box"><h2>和校卷差在哪？</h2><p>另看 2023–24 学年两科各 5 份期末卷，已计入下方总数。物理 56 组里，41 组文字出现“如图、图中、下图、图像、图象”之一。旧版 64 题虽有读图训练，但常把条件直接写出来。现在试着先读坐标，再从图里找条件。</p><p>化学 43 组里，平台明确列出至少两问的有 26 组。旧版 94 题中仅 11 题分问作答。先用短题补概念，再在同一材料里练判断、解释和书写。平台分组和本站分题口径不同，不能直接换算占比。</p>' +
    detail(
      '查看新增样本（命中组数 / 可见组数）',
      samples
        .filter((x) => x.length > 5)
        .map(
          (x) =>
            '<p>' +
            x[1] +
            ' · ' +
            (x[0] == 'P' ? '图示词 ' + x[5] : '多问 ' + x[6]) +
            ' / ' +
            x[3] +
            '</p>',
        )
        .join(''),
    ) +
    '</section>'
  for (let s of ['P', 'C']) {
    let a = samples.filter((x) => x[0] == s)
    h +=
      '<section class="box"><h2>' +
      subject[s] +
      ' · ' +
      a.length +
      ' 份卷的可见部分</h2><small>' +
      a.reduce((n, x) => n + x[3], 0) +
      ' 个题组，收录练习 ' +
      questions(s).length +
      ' 道，均为原创。真题、模拟题与学校原练习收录均为 0。</small><p>' +
      (s == 'P'
        ? '行知有刹车时长、v–t 比较与 DIS；闵行从弹力图过渡到升降分段，新中把多问合在生活情境里。先画时间轴、受力图，列斜率或合力方程；末问估层高、复杂连接体可后放。行知可见圆周与平抛，闵行所见侧重直线与力。只练本册内容。'
        : '宜川让你从现象判断氧化还原，再写离子式；新中有卤离子鉴别和置换证据；洋泾结合海水资源问电子式、配液和误差。先拿试剂、现象、粒子式和守恒，长流程先做分离与单步转化，再碰陌生配平。格致出现二氧化硫，其他卷的可见范围不同。时间紧时后放复杂晶体测量、循环细节。') +
      '</p>'
    h += keys[s]
      .map(
        (t, i) =>
          '<div class="between stat"><span>' +
          t +
          '</span><b>' +
          a.filter((x) => x[4][i]).length +
          ' / ' +
          a.length +
          '</b></div>',
      )
      .join('')
    h +=
      detail(
        '展开卷名与索引',
        a
          .map(
            ([v, t, id, n, m]) =>
              '<article><b>' +
              t.replace('上海市上海市静安区上海市', '上海市静安区') +
              '</b><small>卷号 ' +
              id +
              ' · ' +
              n +
              ' 组</small>' +
              m.map((j, i) => (j ? '<small>' + keys[s][i] + ' · 题组 ' + j + '</small>' : '')).join('') +
              '</article>',
          )
          .join(''),
      ) +
      '<p><a href="https://www.zujuan.com/question/list?xd=3&chid=' +
      (s == 'P' ? 6 : 7) +
      '&province=9&terms=23&page=1" target="_blank" rel="noreferrer">公开列表索引（动态排序）↗</a></p></section>'
  }
  h +=
    '<section class="box"><h2>范围与核验边界</h2><p>上海科学技术出版社《物理 必修第一册》ISBN 978-7-5478-4306-2，《化学 必修第一册》ISBN 978-7-5478-4897-5，均为 2021 年 1 月第 1 版。按版权页和目录定位。化学含绪言、两个项目与 4.4 化学键，学校实际印次和期末进度仍以校内通知为准。</p><p>小红书、抖音搜索未取得可核实的帖子、视频或字幕。菁优网查看整卷需登录，部分公开卷页提示已删除，人人文库预览受限。检索标题、教师经验、学生分享及不明地域题目均不计。没取得完整授权原卷，所有题目和带讲例子独立编写，解析没有假定评分细则。</p><p>所有实验均用于虚拟观察和纸面作答，请勿自行操作。</p></section>'
  frame('考情与范围', h)
}
function render() {
  stopLab()
  trial = null
  helped = false
  picked = ''
  marked = false
  currentAnswer = ''
  let [p = 'home', id, opt] = location.hash.slice(1).split('/')
  p = p || 'home'
  if (
    ![
      'home',
      'book',
      'drill',
      'lab',
      'errors',
      'memo',
      'settings',
      'learn',
      'q',
      'recall',
      'error',
      'sources',
      'finish',
    ].includes(p) ||
    (p == 'learn' && !Object.hasOwn(L, id)) ||
    (p == 'q' && !Object.hasOwn(Q, id)) ||
    (p == 'error' && !Object.hasOwn(S.errors, id)) ||
    (p == 'finish' && !S.run) ||
    (p == 'recall' && !L[S.rec?.ids[S.rec?.i]])
  )
    p = 'home'
  document.documentElement.dataset.theme = S.theme
  let main = ['home', 'errors', 'lab', 'book', 'memo', 'drill'].includes(p)
    ? p
    : { learn: 'book', error: 'errors', q: 'drill', recall: 'memo', finish: 'drill' }[p]
  $('header').innerHTML =
    '<div class="bar">' +
    nav('<img alt="" src="mark.svg">理化研习室', 'home', 'brand') +
    '<nav>' +
    Object.entries(names)
      .map(([k, t]) => nav(icon(k) + t, k, main == k ? 'current' : ''))
      .join('') +
    '</nav>' +
    nav(icon('settings') + '<span>设置</span>', 'settings', 'settings') +
    '</div>'
  if (window.accountEntry) $('.settings').before(window.accountEntry)
  let r = S.run,
    run = opt == 'run' && r && Q[r.ids[r.i]]?.l.id == id
  $('main').className = p == 'home' ? 'home' : 'inside'
  switch (p) {
    case 'home':
      home()
      break
    case 'learn':
      learn(L[id], run, opt)
      break
    case 'book':
      book(id === 'check')
      break
    case 'drill':
      drill()
      break
    case 'lab':
      if (Object.hasOwn(labs, id))
        frame('交互演示', lab(id) + nav('回到讲解和练习', 'learn/' + labs[id][1], 'wide dark'))
      else library()
      break
    case 'memo':
      memo()
      break
    case 'recall':
      recall(L[S.rec.ids[S.rec.i]])
      break
    case 'q':
      quiz(id, opt)
      break
    case 'errors':
      errors()
      break
    case 'error':
      errorView(id)
      break
    case 'finish':
      finish()
      break
    case 'settings':
      settings()
      break
    case 'sources':
      sources()
      break
  }
  if (!Object.hasOwn(names, p) || (p == 'lab' && id)) {
    let back =
      {
        q: trial ? (S.errors[trial.source] ? 'errors' : 'book') : r?.from,
        learn: run ? r.from : checkById.has(opt) ? 'book/check' : 'book',
        lab: 'lab',
        error: 'errors',
        finish: r?.from,
        recall: 'memo',
      }[p] || 'home'
    $('main').insertAdjacentHTML(
      'afterbegin',
      nav(icon('back') + (back === 'book/check' ? '物理易错自查' : names[back] || '刷题'), back, 'plain back'),
    )
  }
  draw()
  window.scrollTo(0, 0)
}
window.onhashchange = render
render()
