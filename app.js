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
    day: 0,
    mode: 30,
    subject: 'C',
    theme: 'auto',
  })
let S = fresh()
try {
  S = JSON.parse(localStorage.getItem(key)) || S
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(S))
  } catch {
    notice('此浏览器无法保存。请导出记录。')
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
    '</p><div class="note">' +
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
const days = [
  [
    '看清现象，读懂面积',
    'C01-1 C01-2 C01-3',
    'P01-1 P01-2',
    'C01-4 C02-1 P05-1 P01-3',
    '把试剂、现象、结论分开说。再画出两块面积。',
  ],
  [
    '从粒子到方程',
    'C02-1 C02-2 C02-3',
    'P02-1 P02-2',
    'C02-4 C12-3 P02-4 P06-2',
    '检查电荷是否守恒。遮住公式，解释为什么减去前一段。',
  ],
  [
    '找到变化的方向',
    'C03-1 C03-2 C03-3',
    'P07-1 P10-1',
    'C03-4 C04-3 P08-1 P10-2',
    '谁失电子？谁给了物块这个力？每一步都说出对象。',
  ],
  [
    '先换单位，再分段',
    'C06-1 C06-2 C08-1',
    'P03-1 P03-2',
    'C07-1 C08-2 C08-3 P05-3',
    '先标所求粒子，再看单位。刹车题先写停车时刻。',
  ],
  [
    '从证据推出结论',
    'C05-1 C05-2 C05-3',
    'P13-2 P14-1',
    'C10-1 C22-2 P13-3 P14-3',
    '能否排除剩余氯气？a–F 图的横轴真的是合力吗？',
  ],
  [
    '用分问串起全程',
    'C14-1 C14-2 C19-1',
    'P15-1 P15-3',
    'C13-2 C21-1 P16-1 P11-2',
    '同是褪色，试剂不同说明什么？画出电梯的三段图。',
  ],
]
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
function todayArt(l) {
  if (['C01', 'P01'].includes(l.id)) return art(l.s)
  let h = '',
    k = l.lab
  if (k == 'fall' || k == 'brake') {
    for (let i = 0; i <= 6; i++) {
      let x = 64,
        y = 24 + i * i * 3
      h += circle(x, y, 5) + line(x + 9, y, 290, y, dash)
    }
    h += label(189, 86, 'h = ½ gt²')
    if (k == 'brake')
      h =
        arrow(51, 141, 309, 141) +
        arrow(51, 141, 51, 15) +
        line(51, 34, 226, 141, 'stroke-width="3"') +
        label(211, 83, 'v = v₀ + at') +
        label(226, 162, 'tₛ') +
        label(38, 36, 'v₀')
  } else if (k == 'lift')
    h =
      rect(55, 25, 72, 130, 'none') +
      rect(66, 68, 50, 58, 'var(--tint)') +
      circle(91, 98, 6) +
      arrow(91, 98, 91, 38) +
      arrow(91, 98, 91, 144) +
      label(111, 51, 'N') +
      label(111, 144, 'G') +
      label(234, 87, 'N − mg = ma')
  else if (k == 'force')
    h =
      line(53, 170, 293, 56) +
      rect(133, 72, 47, 47, 'var(--tint)').replace('<rect', '<rect transform="rotate(-25.4 156 95)"') +
      arrow(156, 95, 156, 161) +
      arrow(156, 95, 132, 44) +
      arrow(156, 95, 205, 72) +
      circle(156, 95) +
      label(178, 159, 'G') +
      label(119, 46, 'N') +
      label(214, 67, 'f')
  else {
    let names =
      k == 'balance'
        ? ['Cl₂', 'Br⁻', 'Br₂']
        : k == 'mol'
          ? ['m', 'n', 'N']
          : l.id == 'C14'
            ? ['SO₂', 'S', 'SO₄²⁻']
            : ['Br₂', 'I⁻', 'I₂']
    for (let i = 0; i < 3; i++) {
      let x = 73 + i * 97,
        y = i == 1 ? 60 : 112
      h += circle(x, y, 36, 'var(--paper)') + circle(x, y, 31, 'none') + label(x, y + 5, names[i])
    }
    h += line(106, 94, 138, 77) + line(202, 77, 234, 94)
  }
  return (
    '<svg class="art" viewBox="0 0 340 180" aria-hidden="true"><defs><marker id="arr" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>' +
    h +
    '</svg>'
  )
}
const names = { home: '今天', book: '整册', drill: '练习', lab: '演示', memo: '记忆', errors: '错题' }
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
function plan(part) {
  let a = days[S.day][part].split(' ')
  return S.mode == 12 ? a.slice(0, 2) : a
}
function startDay(i) {
  start(plan(i), '第 ' + (1 + S.day) + ' 天 · ' + ['', '化学', '物理', '巩固'][i], 'home', true, true)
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
function reviewIDs() {
  if (S.mode == 12) return [learnID(plan(1)[0])]
  return [...new Set([...dueCards(), ...plan(1).concat(plan(2)).map(learnID)])].slice(0, 2)
}
function home() {
  let n = S.day,
    d = days[n],
    short = S.mode == 12
  let html =
    '<div class="titleline"><div><span class="tag">上海高一上　/　必修第一册</span><h1>今日冲刺</h1></div>' +
    seg(
      [
        [12, '12 分钟'],
        [30, '30 分钟'],
        [45, '45 分钟'],
      ],
      S.mode,
      (i) => "change('mode'," + i + ')',
    ) +
    '</div>'
  html +=
    '<div class="days">' +
    days
      .map((x, i) => btn('第 ' + (i + 1) + ' 天', "change('day'," + i + ')', i == n ? 'chosen' : ''))
      .join('') +
    '</div>'
  html +=
    '<div class="between intro"><h2>' +
    (short ? '先补化学 · 两题一回忆' : d[0]) +
    '</h2>' +
    nav('冲刺说明 ' + icon('go'), 'sources', 'plain') +
    '</div><div class="grid cards">'
  for (let i = 1; i <= (short ? 1 : 2); i++) {
    let ids = plan(i),
      l = Q[ids[0]].l,
      done = ids.every((id) => S.logs[id]?.length),
      time = short ? 10 : i == 1 ? 14 : 11
    html +=
      '<section class="box hero"><div class="between"><b class="eyebrow">0' +
      i +
      '　' +
      subject[l.s] +
      (i == 1 ? '先学' : '接力') +
      '</b><span class="muted">' +
      icon('clock') +
      ' ' +
      time +
      ' 分钟</span></div><h2>' +
      l.title +
      '</h2><button class="illustration" aria-label="进入' +
      l.title +
      '" onclick="startDay(' +
      i +
      ')">' +
      todayArt(l) +
      '</button><div class="desc">看演示 · ' +
      labs[l.lab][0] +
      '<small>' +
      ids.join('　') +
      '</small></div>' +
      btn(
        (done ? '再做一遍' : ids.some((id) => S.logs[id]) ? '继续学习' : i == 1 ? '开始学习' : '进入物理') +
          icon('next'),
        'startDay(' + i + ')',
        i == 1 ? 'wide dark' : 'wide',
      ) +
      '</section>'
  }
  let e = due()[0] || due(true).find((i) => S.errors[i].state == 0 && now() - S.logs[i].at(-1).t < 600000)
  let rec = reviewIDs()
  html +=
    '</div><section class="box review"><div class="between"><h2>' +
    icon('repeat') +
    ' 收尾复习</h2><span class="muted">' +
    (short ? 2 : 5) +
    ' 分钟</span></div>'
  if (e && !short)
    html += row(
      '重做 ' + e + ' · ' + Q[e].l.title,
      '只选一道。先遮住上次答案，卡住就看第一步。',
      "redo('" + e + "')",
      icon('errors'),
    )
  html +=
    row(
      '遮住答案，试着说出来',
      rec.map((id) => L[id].title).join(' · '),
      'recite(reviewIDs())',
      icon('memo'),
    ) +
    '<small>' +
    (short ? '遮住讲解，试着复述刚才的化学依据。' : d[4]) +
    '</small></section>'
  if (S.mode == 45)
    html +=
      '<section class="box">' +
      row('加练 15 分钟 · 订正也算在内', plan(3).join('　'), 'startDay(3)', icon('drill')) +
      '</section>'
  let why = [
    '新中化学要求鉴别卤离子，行知物理让你比较速度图。今天先把颜色说准，再用面积判断位移。',
    '化学可见题组中有 17 份卷提到离子方程式。闵行有直尺与落体情境，先用累计量解决时间区间。',
    '宜川有电子转移，闵行有先作受力图再列式的分问。只写最终结果可能漏掉判断依据。',
    '洋泾把配液和误差放在同组，行知出现刹车问题。两类题都先找出公式的使用条件。',
    '格致用海水提溴连起氧化还原和物质的量，新中与闵行均有 DIS 实验。先写转化关系或图线斜率。',
    '格致和宜川考查二氧化硫的性质，闵行的电梯题从加速度问到估算。今天做前几问，再试完整分段。',
  ][n]
  html += detail(
    '今天为什么先练这些？',
    '<p>' +
      why +
      '</p><small>依据限于各卷公开题组，练习均为原创。' +
      (short ? '本次只选化学部分。' : '') +
      '</small>',
  )
  html +=
    '<div class="between foot">' +
    nav('上海卷依据与范围', 'sources', 'plain') +
    nav('导入与备份', 'settings', 'plain') +
    '</div>'
  $('main').innerHTML = html
}
function detail(summary, body, open = false) {
  return '<details ' + (open ? 'open' : '') + '><summary>' + summary + '</summary>' + body + '</details>'
}
function learn(l, run) {
  let ids = run ? S.run.ids : l.qs,
    i = run ? S.run.i : 0
  S.subject = l.s
  S.last[l.s] = ids[i]
  save()
  let a = tag(l) + '<h1>' + l.title + '</h1><section class="box">' + guide(l) + bridgesFor(l) + '</section>'
  if (l.lab) a += lab(l.lab, l.id)
  a +=
    '<section class="box"><h2>合上讲解，试着回答</h2><p>' +
    l.cue +
    '</p>' +
    detail('核对回忆', '<p>' + l.recall + '</p>') +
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
function book() {
  let s = S.subject,
    a = toggleSub(),
    i = S.last[s]
  if (i)
    a +=
      '<section class="box">' +
      row('继续 · ' + Q[i].l.title, '上次位置 ' + i, "resume('" + i + "')", icon('repeat')) +
      '</section>'
  a +=
    '<p class="muted">按沪科技版目录分章。点知识点看讲解、带做和同类练习。</p><input id="search" type="search" placeholder="搜索知识点、题干或公式" oninput="filterBook(this.value)">'
  a += '<div id="library"></div>'
  frame('整册学习', a)
  filterBook('')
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
              [l.title, l.model, l.base, l.rule, l.ask, l.example, ...l.qs.map((j) => Q[j].prompt)]
                .join(' ')
                .toLowerCase()
                .includes(v.toLowerCase()),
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
      l.recall +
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
      '<p>先默写再核对。忘了隔 10 分钟，犹豫隔 1 小时，会了隔 1、2、4、5 天。每天收尾优先取两张到期卡。</p>' +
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
          (x.ok === true ? '答对' : x.ok === false ? '答错' : '需再练') +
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
function quiz(id) {
  let q = Q[id],
    r = S.run
  if (!r || r.ids[r.i] !== id) {
    S.run = r = { ids: [id], how: '单题练习', i: 0, results: {}, from: 'drill' }
  }
  S.subject = q.l.s
  S.last[q.l.s] = id
  save()
  let auto = q.opts.length || q.key.startsWith('#'),
    e = S.errors[id]
  let html =
    '<div class="between"><span class="tag">' +
    r.how +
    '　' +
    (r.i + 1) +
    ' / ' +
    r.ids.length +
    '</span>' +
    btn('跳过', 'step(S.run.i+1)', 'plain') +
    '</div><progress max="' +
    r.ids.length +
    '" value="' +
    r.i +
    '"></progress>'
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
    '</h2>'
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
      '<textarea id="input" oninput="S.draft[active().id]=this.value;save()" placeholder="' +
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
    supplement(q.l) +
    (e ? hist(id) : '') +
    '</section><section id="sol"></section><section id="after"></section>'
  $('main').innerHTML = html
}
const active = () => Q[S.run.ids[S.run.i]]
let picked = '',
  currentAnswer = '',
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
  currentAnswer = $('#input')?.value?.trim() || '未作答，查看了解析'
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
  $('#feedback').scrollIntoView({ block: 'center' })
}
function record(ok, part = '', reason = '') {
  if (marked) return
  marked = true
  let q = active(),
    i = q.id,
    l = q.l.id,
    t = now()
  let x = { t, a: currentAnswer, ok, part, reason: reason || (ok === null ? '靠猜或不确定' : '') }
  ;(S.logs[i] ??= []).push(x)
  S.run.results[i] = ok
  delete S.draft[i]
  if (!S.cards[l] || ok !== true) S.cards[l] = { due: t + 600000, n: 0 }
  if (ok !== true) S.errors[i] = { state: ok === null ? 1 : 0, due: t + 600000 }
  else if (S.errors[i] && S.errors[i].state != 2) S.errors[i] = { state: 1, due: t + dayMS }
  save()
  postAnswer()
}
function guess() {
  let id = active().id,
    x = S.logs[id].at(-1)
  x.reason = '靠猜或不确定'
  S.errors[id] = { state: 1, due: now() + 600000 }
  S.cards[learnID(id)] = { n: 0, due: now() + 600000 }
  save()
  postAnswer()
}
function reason(t) {
  S.logs[active().id].at(-1).reason = t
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
function postAnswer() {
  let q = active(),
    id = q.id,
    x = S.logs[id].at(-1),
    e = S.errors[id]
  $('#after').innerHTML =
    '<div class="box">' +
    (e
      ? '<h3>错题本 · ' +
        (x.part || id) +
        '</h3><p>可能的原因，按你的实际情况选择或改写。</p><div class="chips">' +
        [q.trap, '审题遗漏', '计算或符号错误', '靠猜或不确定']
          .map((t) => btn(t, "reason('" + t + "');postAnswer()"))
          .join('') +
        '</div><textarea aria-label="错因" placeholder="填写自己的错因" oninput="reason(this.value)">' +
        esc(x.reason) +
        '</textarea>' +
        stateButtons(id) +
        btn('验证同一方法', 'similar("' + id + '")', 'wide')
      : btn('猜对了，加入错题本', 'guess()', 'wide')) +
    btn(
      S.run.i + 1 == S.run.ids.length ? '完成本组' : '下一题 ' + icon('next'),
      'step(S.run.i+1)',
      'wide dark',
    ) +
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
      btn('再做这组', 'step(0,true)', 'wide') +
      nav('返回' + (names[r.from] || '今天'), r.from, 'wide dark') +
      '</section>',
  )
}
function redo(id) {
  start([id], '遮答案重做', 'errors')
}
function similar(id) {
  let l = Q[id].l,
    a = l.qs.filter((i) => i != id).sort((a, b) => (S.logs[a]?.length || 0) - (S.logs[b]?.length || 0))
  let i = a.find((i) => Q[i].kind === Q[id].kind && !S.logs[i]) || a[0]
  start([i], S.logs[i] ? '同类复练' : '同类新题', 'errors')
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
      '</section><small>同一题只保留一条，历次答案都在题内。待复练的题会在首页收尾时优先出现。</small>',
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
      q.opts.map((x, j) => '<p>' + String.fromCharCode(65 + j) + '　' + x + '</p>').join('') +
      btn('遮住答案重做', 'redo("' + i + '")', 'wide dark') +
      hist(i) +
      detail('核对正确答案和关键解析', solve(q)) +
      supplement(q.l) +
      btn('同方法再做一题', 'similar("' + i + '")', 'wide') +
      stateButtons(i) +
      '<small>选“仍不会”可恢复已掌握的题，10 分钟后到期。</small></section>',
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
    obj(d) &&
      d.v === 1 &&
      ['auto', 'dark', 'light'].includes(d.theme) &&
      [12, 30, 45].includes(d.mode) &&
      ['C', 'P'].includes(d.subject) &&
      Number.isInteger(d.day) &&
      !!days[d.day],
  )
  let a = fresh()
  for (let k of ['mode', 'subject', 'day', 'theme']) a[k] = d[k]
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
    localStorage.setItem(key, JSON.stringify(a))
    S = a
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
      '</section><section class="box"><h2>在设备之间接力</h2><p>记录只保存在本浏览器当前站点，不会自动同步。换手机或清除浏览数据前，先导出 JSON 到自己的文件夹。另一设备在这里导入，将替换本地记录。请勿把备份上传到公开仓库。</p>' +
      btn('导出记录', 'exportData()', 'dark') +
      btn('导入备份', "$('#file').click()") +
      '<input id="file" type="file" accept=".json,application/json" hidden onchange="importData(this.files[0]);this.value=\'\'"></section><section class="box">' +
      pathrow('考情、教材和节奏', '样本口径 · 路线 · 版本', 'sources') +
      detail('CASIO fx-991CN CW', casio('例如 11÷44×2×6.02，执行后显示 3.01。')) +
      '</section>',
  )
}
function sources() {
  let h =
    '<section class="box"><h2>五天打底，第六天串联</h2><p>前五天每天化学 3 题、物理 2 题，第六天再做 5 题。核心共 25 或 30 题，带讲和重做另算。每组先看讲解和演示约 4 分钟，余下时间用于作答和订正。合计 14 + 11 + 5 分钟。加练 15 分钟含订正，未学过的点先读例题。估时非实测限时。</p><p>漏一天可把第六天让给漏掉的那组。忙时选 12 分钟，先做两道化学和两分钟回忆。已会的直接跳题，日期手动选，不强制解锁。收尾最多重做一道错题，没到期时可提前，优先顺序按复习时间。没有错题就口述当天的两步判断。</p>' +
    days
      .map((d, i) => row('第 ' + (i + 1) + ' 天 · ' + d[0], d[4], 'S.day=' + i + ";save();go('home')"))
      .join('') +
    '</section>'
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
        ? '行知有刹车时长、v–t 比较与 DIS；闵行从弹力图过渡到升降分段，新中把多问合在生活情境里。先画时间轴、受力图，列斜率或合力方程；末问估层高、复杂连接体可后放。行知可见圆周与平抛，闵行所见侧重直线与力。超出本册的题不进主线。'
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
  frame('冲刺说明', h)
}
function render() {
  stopLab()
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
  let r = S.run,
    run = opt == 'run' && r && Q[r.ids[r.i]]?.l.id == id
  $('main').className = p == 'home' ? 'home' : 'inside'
  switch (p) {
    case 'home':
      home()
      break
    case 'learn':
      learn(L[id], run)
      break
    case 'book':
      book()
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
      quiz(id)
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
        q: r?.from,
        learn: run ? r.from : 'book',
        lab: 'lab',
        error: 'errors',
        finish: r?.from,
        recall: 'memo',
      }[p] || 'home'
    $('main').insertAdjacentHTML(
      'afterbegin',
      nav(icon('back') + (names[back] || '今天'), back, 'plain back'),
    )
  }
  draw()
  window.scrollTo(0, 0)
}
window.onhashchange = render
render()
