const labs = {
  area: [
    '两块面积怎样相加',
    'P01',
    ['初速度 (m/s)', 0, 6, 3],
    ['加速度 (m/s²)', 0, 4, 2],
    ['时长 (s)', 2, 6, 4],
  ],
  fall: ['自由落体 · 最后 1 秒', 'P02', ['总时间 T (s)', 2, 6, 4], ['g (m/s²)', 9.8, 10, 10, 0.2]],
  brake: ['刹车后还在走吗', 'P03', ['初速度 (m/s)', 6, 20, 12], ['减速度大小 (m/s²)', 2, 6, 3]],
  force: ['斜面上的三个力', 'P07', ['倾角 θ (°)', 0, 60, 30], ['质量 (kg)', 1, 5, 2]],
  lift: ['升降、速度与示重', 'P15', ['质量 (kg)', 40, 80, 50], ['加速段大小 (m/s²)', 1, 3, 1]],
  silver: [
    '试管里的证据',
    'C01',
    ['检验情境', ['Cl⁻ 与 Ag⁺', 'Br⁻ 与 Ag⁺', 'I⁻ 与 Ag⁺', 'SO₄²⁻ 与 Ba²⁺', 'CO₃²⁻ 先遇酸']],
  ],
  color: [
    '观察记录 · 颜色',
    'C04',
    ['观察对象', ['氯水与紫色石蕊', '淀粉检验碘', 'SO₂ 与品红', '氨与湿红色石蕊', '碘水与四氯化碳']],
  ],
  balance: ['配平与电子转移', 'C03', ['Br⁻ 的系数', 1, 4, 1], ['Cl⁻ 的系数', 1, 4, 1]],
  mol: ['从天平到分子', 'C06', ['物质', ['H₂O', 'CO₂', 'O₂']], ['份数（每份 0.25 mol）', 1, 8, 2]],
  concentration: [
    '容量瓶 · 浓度与误差',
    'C08',
    ['目标体积 (mL)', 100, 250, 100, 150],
    ['转移中损失 (%)', 0, 10, 0],
    ['定容偏差 (mL)', -2, 2, 0],
  ],
  atom: ['核外电子排布', 'C20', ['原子序数 Z', 1, 18, 17]],
}
let running = 0,
  labName = ''
const fmt = (n) => Math.round(n * 100) / 100
const line = (x, y, u, v, extra = '') =>
    '<line x1="' + x + '" y1="' + y + '" x2="' + u + '" y2="' + v + '" ' + extra + '/>',
  arrow = (x, y, u, v) => line(x, y, u, v, 'stroke-width="2" marker-end="url(#arr)"'),
  circle = (x, y, r = 4, fill = 'currentColor') =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>',
  label = (x, y, t, a = 'middle') =>
    '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '">' + t + '</text>',
  rect = (x, y, w, h, c) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>',
  dash = 'stroke-dasharray="4 4" opacity=".55"'
function graph(body) {
  return (
    '<svg class="plot" viewBox="0 0 340 216" role="img" aria-label="' +
    labs[labName][0] +
    '"><defs><marker id="arr" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="currentColor" stroke="none"/></marker><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" opacity=".55"/></pattern></defs>' +
    body +
    '</svg>'
  )
}
function lab(k, id) {
  let preset = { C05: 1, C10: 4, C13: 3, C14: 2, C16: 3 }[id] || 0
  let [name, , ...fields] = labs[k]
  return (
    '<section id="lab" class="box" data-kind="' +
    k +
    '"><h2>' +
    name +
    '</h2><small>' +
    {
      silver: '先预测沉淀颜色，再播放。',
      concentration: '定容少加一点水，浓度往哪边变？',
      color: '先说初色和终色，再核对观察记录。',
      fall: '试着停在粗线起点，读出当时的速度。',
      area: '先猜初速度变大时，哪块面积不变？',
      brake: '先判断哪一刻速度降到零。',
      atom: '试着先写下各层电子数。',
      balance: '先改系数，再逐步核对两边。',
      force: '先想象去掉摩擦，物块会往哪边滑？',
      lift: '观察上行减速时示重如何变化。',
      mol: '想想从克换到摩尔该乘还是除。',
    }[k] +
    '</small><div id="chart"></div><div id="out" aria-live="off"></div><div class="row">' +
    btn('播放', 'play()', 'dark play') +
    btn('回放', 'play(true)') +
    '<input aria-label="演示进度" type="range" id="time" min="0" max="1000" value="' +
    (k == 'silver' || k == 'color' || k == 'balance' ? 0 : 700) +
    '" oninput="stopLab();draw()"></div><div id="params">' +
    fields
      .map(
        ([n, m, b, v, step = 1], i) =>
          '<label>' +
          n +
          ' ' +
          (Array.isArray(m)
            ? '<select onchange="draw()">' +
              m
                .map(
                  (s, j) =>
                    '<option value="' + j + '" ' + (j === preset ? 'selected' : '') + '>' + s + '</option>',
                )
                .join('') +
              '</select>'
            : '<b id="val' +
              i +
              '"></b><input aria-label="' +
              n +
              '" type="range" min="' +
              m +
              '" max="' +
              b +
              '" value="' +
              v +
              '" step="' +
              step +
              '" oninput="draw()">') +
          '</label>',
      )
      .join('') +
    '</div></section>'
  )
}
function stopLab() {
  cancelAnimationFrame(running)
  running = 0
  if ($('.play')) $('.play').textContent = '播放'
}
function play(restart) {
  if (running && !restart) return stopLab()
  stopLab()
  let e = $('#time'),
    t0 = performance.now(),
    start = restart || +e.value === 1000 ? 0 : +e.value
  $('.play').textContent = '暂停'
  const tick = (t) => {
    e.value = Math.min(1000, start + (t - t0) / 7)
    draw()
    if (+e.value < 1000) running = requestAnimationFrame(tick)
    else stopLab()
  }
  running = requestAnimationFrame(tick)
}
function draw() {
  if (!$('#lab')) return
  let k = (labName = $('#lab').dataset.kind),
    p = +$('#time').value / 1000,
    h = '',
    r = '',
    z = '',
    f = fmt
  const [a, b, d] = [...document.querySelectorAll('#params input,#params select')].map((e, i) => {
    if ($('#val' + i)) $('#val' + i).textContent = e.value
    return +e.value
  })
  if (k == 'fall') {
    let T = a,
      t = p * T,
      g = b,
      H = (u) => (g * u * u) / 2,
      y = (u) => 23 + 145 * (u / T) ** 2,
      m = T - 1
    h =
      line(57, 23, 57, 168) +
      line(25, 168, 109, 168) +
      line(31, 23, 100, 23, dash) +
      line(30, y(m), 119, y(m), dash) +
      label(125, 26, '释放 · 0 m', 'start') +
      label(125, y(m) + 4, '前 ' + m + ' s · ' + f(H(m)) + ' m', 'start') +
      label(125, 165, '总计 ' + T + ' s · ' + f(H(T)) + ' m', 'start') +
      line(95, y(m), 95, 168, 'stroke-width="4"') +
      circle(57, y(t), 7) +
      arrow(75, y(t), 75, y(t) + 24 * p)
    for (let j = 0; j < T; j++) h += circle(57, y(j), 2.5, 'var(--paper)')
    let x = (u) => 24 + (290 * u) / T
    h +=
      line(24, 188, 314, 188) +
      line(x(m), 188, 314, 188, 'stroke-width="6"') +
      circle(x(t), 188, 6) +
      label(24, 209, '0') +
      label(x(m), 209, 'T−1') +
      label(314, 209, 'T')
    r = 't = ' + f(t) + ' s　已落 ' + f(H(t)) + ' m　v = ' + f(g * t) + ' m/s'
    z =
      '粗线是最后 1 s，起始速度 ' +
      f(g * m) +
      ' m/s。全段位移 ' +
      f(H(T)) +
      ' − ' +
      f(H(m)) +
      ' = ' +
      f(H(T) - H(m)) +
      ' m。'
  } else if (k == 'area' || k == 'brake') {
    let br = k == 'brake',
      stop = a / b,
      T = br ? stop + 2 : d,
      t = T * p,
      u = br ? Math.min(t, stop) : t,
      acc = br ? -b : b,
      v = Math.max(0, a + acc * u),
      vmax = Math.max(1, a, br ? 0 : a + b * T),
      X = (q) => 41 + (267 * q) / T,
      Y = (q) => 160 - (124 * q) / vmax
    let end = br ? stop : T,
      move = a * u + (acc * u * u) / 2,
      total = a * end + (acc * end * end) / 2
    h =
      rect(41, Y(a), X(u) - 41, 160 - Y(a), 'var(--tint)') +
      '<path d="M41 ' +
      Y(a) +
      'H' +
      X(u) +
      'V' +
      Y(v) +
      'Z" fill="url(#hatch)"/>' +
      arrow(41, 160, 326, 160) +
      arrow(41, 160, 41, 13) +
      label(55, 17, 'v (m/s)', 'start') +
      label(326, 179, 't/s') +
      line(41, Y(a), X(end), Y(a + acc * end), 'stroke-width="2.5"') +
      line(X(t), 33, X(t), 161, dash) +
      circle(X(t), Y(v), 5) +
      label(33, Y(a) + 4, a, 'end') +
      label(X(end) - 7, 178, f(end)) +
      line(41, 201, 308, 201) +
      circle(41 + (267 * move) / (total || 1), 201, 6) +
      label(13, 205, 'x')
    if (br) h += line(X(stop), 160, 308, 160, 'stroke-width="3"')
    else if (b) h += label(305, 26, a + b * T)
    r = f(t) + ' s　v = ' + f(v) + ' m/s　x = ' + f(move) + ' m'
    z = br
      ? '停车时刻 ' +
        f(stop) +
        ' s。有效时间 ' +
        f(u) +
        ' s，位移 = ' +
        f(a * u) +
        ' − ' +
        f((b * u * u) / 2) +
        ' m。斜线区域要扣除，停车后 x 不变。'
      : '矩形 v₀t = ' +
        f(a * u) +
        ' m，斜线三角形 ½·t·at = ' +
        f((b * u * u) / 2) +
        ' m。下方圆点与位移同步。'
  } else if (k == 'force') {
    let w = (a * Math.PI) / 180,
      c = Math.cos(w),
      s = Math.sin(w),
      g = b * 10,
      x = 170,
      y = 108,
      R = 60 + b * 4
    h =
      '<g transform="translate(170 108) rotate(' +
      -a +
      ')">' +
      rect(-23, -18, 46, 36, 'var(--tint)') +
      line(-108, 18, 108, 18) +
      '</g>' +
      line(58, 126, 277, 126, dash) +
      circle(x, y, 3)
    let vect = (dx, dy, t) =>
      arrow(x, y, x + dx, y + dy) + label(x + dx + Math.sign(dx) * 13, y + dy + (dy < 0 ? -7 : 16), t)
    h += vect(0, R, 'G')
    if (p > 0.25) h += vect(-R * c * s, -R * c * c, 'N')
    if (p > 0.55 && a) h += vect(R * c * s, -R * s * s, 'f')
    if (p > 0.8)
      h +=
        line(x, y, x - R * c * s, y + R * s * s, dash) +
        line(x, y, x + R * c * s, y + R * c * c, dash) +
        line(x - R * c * s, y + R * s * s, x, y + R, dash) +
        line(x + R * c * s, y + R * c * c, x, y + R, dash)
    r = 'G = ' + g + ' N　N = ' + f(g * c) + ' N　f = ' + f(g * s) + ' N'
    z =
      '假设始终静止，静摩擦足够，g = 10 m/s²。' +
      (p <= 0.25
        ? '先画地球施加的重力。'
        : p <= 0.55
          ? '支持力垂直于斜面。'
          : p <= 0.8
            ? '静摩擦抵消下滑趋势。'
            : '虚线只分解重力，不增添新力。')
  } else if (k == 'lift') {
    let t = 7 * p,
      A = t < 2 ? b : t < 5 ? 0 : t < 7 ? -b : 0,
      v = b * Math.min(t, 2, 7 - t),
      y = t < 2 ? (b * t * t) / 2 : t < 5 ? b * (2 * t - 2) : b * (10 - (7 - t) ** 2 / 2),
      Y = 160 - (120 * y) / (10 * b),
      N = a * (10 + A)
    h =
      rect(27, 12, 74, 183, 'none') +
      rect(34, Y - 22, 60, 48, 'var(--tint)') +
      circle(64, Y, 5) +
      arrow(64, Y, 64, Y - 20 - 2 * A) +
      arrow(64, Y, 64, Y + 20) +
      label(65, 210, f(y) + ' m') +
      arrow(143, 162, 323, 162) +
      arrow(143, 162, 143, 29) +
      label(150, 22, 'v (m/s)', 'start') +
      label(310, 182, 't/s') +
      '<path d="M143 162L191 60H263L311 162" fill="none" stroke-width="2"/>' +
      circle(143 + 24 * t, 162 - (51 * v) / b, 5) +
      label(210, 48, 2 * b) +
      label(191, 179, '2') +
      label(263, 179, '5')
    r = f(t) + ' s　v = ' + f(v) + ' m/s　a = ' + A + ' m/s²'
    z =
      '向上为正，g=10 m/s²。示重 N = ' +
      a +
      ' × (10 ' +
      (A >= 0 ? '+ ' : '− ') +
      Math.abs(A) +
      ') = ' +
      N +
      ' N。' +
      (A < 0 ? '还在上升，但已经失重。' : A > 0 ? '加速上升，超重。' : '加速度为零。')
  } else if (k == 'silver' || k == 'color') {
    let mode = k == 'silver',
      stage = p < 0.28 ? 0 : p < 0.64 ? 1 : 2
    let sets = mode
      ? [
          ['无色', '酸化后澄清', '白色沉淀', 'Ag⁺ + Cl⁻ → AgCl↓', '#fff'],
          ['无色', '酸化后澄清', '浅黄色沉淀', 'Ag⁺ + Br⁻ → AgBr↓', '#f3e6ab'],
          ['无色', '酸化后澄清', '黄色沉淀', 'Ag⁺ + I⁻ → AgI↓', '#f6ca32'],
          ['无色', '加稀盐酸后澄清', '白色沉淀', 'Ba²⁺ + SO₄²⁻ → BaSO₄↓', '#fff'],
          ['无色', '出现气泡', '气泡逸出后澄清', 'CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O', '#fff'],
        ]
      : [
          ['紫色', '变红', '褪至无色', '酸性 → 氧化漂白', ['#9268bf', '#d65160', '#e0e9ee']],
          [
            '无色',
            '加入少量碘水',
            '显蓝色',
            '检出碘单质，不能直接检出 I⁻',
            ['#e0e9ee', '#e2bf74', '#324d97'],
          ],
          ['红色', '褪色', '加热后复红', '与品红结合的产物不稳定', ['#d53465', '#e0e9ee', '#d53465']],
          ['湿润红色试纸', '接触氨', '变蓝', '氨的水溶液显碱性', ['#c7475b', '#c7475b', '#416fbc']],
          [
            '浅棕色碘水',
            '两相接触',
            '下层紫色',
            '碘进入密度较大的有机层',
            ['#bd812e', '#bd812e', '#eee2bd'],
          ],
        ]
    let s = sets[a],
      liquid = mode ? '#c9d7df' : s[4][stage],
      paper = !mode && a == 3
    h =
      '<g stroke="#56616b">' +
      (paper
        ? rect(44, 28, 42, 143, liquid)
        : '<path d="M27 23V145a36 36 0 0 0 72 0V23" fill="#a6bdcc" fill-opacity=".16" stroke="currentColor" stroke-width="2"/><path d="M31 71V145a32 32 0 0 0 64 0V71Z" fill="' +
          liquid +
          '"/>')
    if (mode && a < 4 && stage == 2)
      for (let i = 0; i < 32; i++)
        h += circle(
          44 + ((i * 17) % 39),
          82 + ((i * 11) % 66) * (1 - p) + (62 * (p - 0.64)) / 0.36 + ((i * 7) % 17),
          4,
          s[4],
        )
    if (mode && a == 4 && stage == 1)
      for (let i = 0; i < 10; i++) h += circle(41 + i * 5, 152 - ((p * 300 + i * 19) % 114), 3, 'none')
    if (!mode && a === 4 && stage === 2) h += '<path d="M31 120V145a32 32 0 0 0 64 0V120Z" fill="#80389f"/>'
    h += '</g>'
    if (!paper && mode && p > 0 && p < 0.64) h += circle(64, 18 + ((p * 6) % 1) * 47, 4, '#849bad')
    for (let i = 0; i <= stage; i++) h += label(122, 50 + 48 * i, i + 1 + '　' + s[i], 'start')
    h += label(170, 205, '课堂记录示意 · 非实际反应速率')
    r = s[stage]
    z =
      stage == 2
        ? s[3]
        : mode
          ? stage
            ? '观察是否有干扰，再进入下一步。'
            : '先看原液，再看加酸后的变化。'
          : '先描述眼睛看到的，再推断成因。'
    if (mode && a < 4) z = (a == 3 ? '稀盐酸，再加 BaCl₂' : '稀硝酸，再加 AgNO₃') + '　' + z
    if (mode && a === 4) z = '加入足量稀硝酸。' + z
    if (mode && stage === 2 && a < 4) z += ' 两种自由移动的离子结合，形成难溶固体。'
  } else if (k == 'balance') {
    let ok = a == 2 && b == 2
    h = label(170, 31, 'Cl₂ + ' + a + 'Br⁻   →   ' + b + 'Cl⁻ + Br₂')
    ;[
      ['氯原子', 2, b],
      ['溴原子', a, 2],
      ['总电荷', -a, -b],
    ].forEach(([n, l, m], i) => {
      let y = 72 + i * 49
      h += label(14, y, n, 'start') + label(118, y, l) + label(257, y, m)
      if (p > i / 3) h += label(188, y, l == m ? '=' : '≠')
      for (let j = 0; j < Math.abs(l); j++) h += circle(100 + j * 12, y + 14)
      for (let j = 0; j < Math.abs(m); j++) h += circle(239 + j * 12, y + 14)
    })
    r = ok ? '三项都守恒' : '拖动两个系数，逐行对比'
    z = ok
      ? '每个 Br⁻ 失 1e⁻，两个氯原子各得 1e⁻，共转移 2e⁻。'
      : '只调化学式前面的数。下标一改，物质就变了。'
  } else if (k == 'concentration') {
    let n = (a / 1000) * 0.2,
      m = n * 58.5,
      V = a + d,
      N = n * (1 - b / 100),
      c = (N * 1000) / V,
      y = 69 - d * 7
    let stage = p < 0.3 ? 0 : p < 0.72 ? 1 : 2
    let flask = 'M69 19V89L20 163Q11 187 40 187H124Q153 187 144 163L95 89V19Z'
    h =
      '<defs><clipPath id="flask"><path d="' +
      flask +
      '"/></clipPath></defs><path d="' +
      flask +
      '" fill="none" stroke-width="2"/>'
    let Y = stage === 0 ? 186 : stage === 1 ? 132 : y
    if (stage)
      h +=
        '<path d="M12 ' +
        (Y - 4) +
        'H69q13 8 26 0H153V191H12Z" fill="#88a5bf" fill-opacity=".65" clip-path="url(#flask)"/>'
    h +=
      line(57, 69, 108, 69) +
      label(88, 207, a + ' mL') +
      label(160, 35, '目标 0.200 mol/L', 'start') +
      label(160, 70, 'NaCl ' + m.toFixed(3) + ' g', 'start')
    if (stage > 0) h += label(160, 105, '损失 ' + b + '%', 'start')
    if (stage === 2)
      h += label(160, 140, '定容 ' + V + ' mL', 'start') + label(160, 175, 'c ≈ ' + c.toFixed(4), 'start')
    r = [
      '称量 · n = ' + n.toFixed(3) + ' mol',
      '转移 · n = ' + N.toFixed(4) + ' mol',
      '定容 · ' + (Math.abs(c - 0.2) < 1e-8 ? '恰好' : c > 0.2 ? '偏高' : '偏低'),
    ][stage]
    z =
      stage === 0
        ? 'm = cVM，体积先换成 L。'
        : stage === 1
          ? '原有溶质乘以转移比例 ' + (100 - b) + '%。'
          : 'c = ' +
            N.toFixed(4) +
            ' ÷ ' +
            (V / 1000).toFixed(3) +
            ' ≈ ' +
            c.toFixed(4) +
            ' mol/L。液面偏差放大示意，溶液本身无色。'
  } else if (k == 'mol') {
    let M = [18, 44, 32][a],
      n = b / 4,
      m = M * n
    h =
      label(170, 30, ['H₂O', 'CO₂', 'O₂'][a] + '　M = ' + M + ' g/mol') +
      label(52, 85, m + ' g') +
      arrow(90, 80, 132, 80) +
      label(110, 65, '÷ M') +
      label(170, 85, p > 0.25 ? n + ' mol' : '?') +
      arrow(209, 80, 251, 80) +
      label(230, 65, '× Nₐ') +
      label(292, 85, p > 0.55 ? 'N 个' : '?')
    for (let i = 0; i < Math.floor(p * b * 1.9) && i < b; i++) {
      let x = 36 + i * 38
      h += circle(x, 139, 9) + circle(x + 10, a == 1 ? 139 : 132, 5, 'var(--muted)')
      if (a < 2) h += circle(x - 10, a == 1 ? 139 : 132, 5, 'var(--muted)')
    }
    h += label(170, 187, '每组图标代表 0.25 mol 分子')
    r = m + ' g ÷ ' + M + ' g/mol = ' + n + ' mol'
    z =
      '约 ' +
      Math.round(n * 6020) / 1000 +
      ' × 10²³ 个分子。每个分子含 ' +
      [1, 2, 2][a] +
      ' 个氧原子，所以有 ' +
      n * [1, 2, 2][a] +
      ' mol 氧原子。'
  } else {
    let count = Math.round(a * p),
      arr = [Math.min(a, 2), Math.min(8, Math.max(a - 2, 0)), Math.max(a - 10, 0)]
    h = label(110, 113, '+' + a)
    let i = 0
    arr.forEach((n, j) => {
      if (!n) return
      let R = 32 + 31 * j
      h += circle(110, 108, R, 'none')
      for (let m = 0; m < n; m++) {
        if (++i <= count)
          h += circle(
            110 + R * Math.cos((m * 2 * Math.PI) / n),
            108 + R * Math.sin((m * 2 * Math.PI) / n),
            4,
          )
      }
      h += label(225, 68 + j * 42, '第 ' + (j + 1) + ' 层　' + n, 'start')
    })
    r =
      '中性原子 ' +
      ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ')[a] +
      '　已标 ' +
      count +
      ' / ' +
      a +
      ' 个电子'
    z =
      '示意按层标数，未标的电子仍在。圆圈不代表确定轨道。最终排布 ' + arr.filter(Boolean).join('、') + '。'
  }
  $('#chart').innerHTML = graph(h)
  $('#out').innerHTML = '<b>' + r + '</b><p>' + z + '</p>'
}
